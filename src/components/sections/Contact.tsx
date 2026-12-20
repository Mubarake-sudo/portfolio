'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, CheckCircle2, MapPin, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SOCIAL_LINKS } from '@/lib/data';
import { FadeUp, MaskReveal } from '@/components/ui/MotionPrimitives';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const MIN_SUBMIT_DELAY_MS = 3000;
const COOLDOWN_MS = 30000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { t } = useTranslation();
  const mountedAtRef = useRef<number>(Date.now());
  const lastSubmittedAtRef = useRef<number>(0);

  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    // 1. Protection honeypot : un utilisateur humain ne remplit jamais ce champ caché
    if (formData.botcheck.trim() !== '') {
      setStatus('success');
      setFeedback(t('contact.form.success'));
      return;
    }

    // 2. Protection temporelle contre les soumissions automatisées instantanées
    const now = Date.now();
    if (now - mountedAtRef.current < MIN_SUBMIT_DELAY_MS) {
      setStatus('error');
      setFeedback(t('contact.form.spamWait'));
      return;
    }

    // 3. Cooldown entre deux soumissions réussies pour éviter le flood
    if (lastSubmittedAtRef.current && now - lastSubmittedAtRef.current < COOLDOWN_MS) {
      setStatus('error');
      setFeedback(t('contact.form.cooldown'));
      return;
    }

    // 4. Validation stricte des champs avant appel réseau
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (
      name.length < 2 ||
      !EMAIL_REGEX.test(email) ||
      subject.length < 3 ||
      message.length < 10
    ) {
      setStatus('error');
      setFeedback(t('contact.form.validationError'));
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '9e77b776-4ff8-43ae-9920-3fe19c349f95',
          name,
          email,
          subject,
          message,
          botcheck: false,
        }),
      });

      const result = await response.json();

      if (result.success) {
        lastSubmittedAtRef.current = Date.now();
        setStatus('success');
        setFeedback(t('contact.form.success'));
        setFormData({ name: '', email: '', subject: '', message: '', botcheck: '' });
      } else {
        setStatus('error');
        setFeedback(t('contact.form.error'));
      }
    } catch {
      setStatus('error');
      setFeedback(t('contact.form.error'));
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-graphite text-white editorial-grain editorial-section border-t border-white/10"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Colonne gauche : déclaration visuelle forte + coordonnées directes */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <FadeUp>
                <p className="section-eyebrow text-white/50">{t('contact.eyebrow')}</p>
              </FadeUp>

              <MaskReveal className="mt-5">
                <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-editorial leading-[1.03] text-white">
                  {t('contact.title')}
                </h2>
              </MaskReveal>

              <FadeUp delay={0.12}>
                <p className="mt-6 text-base text-white/65 leading-relaxed max-w-md">
                  {t('contact.subtitle')}
                </p>
              </FadeUp>
            </div>

            {/* Coordonnées structurées */}
            <FadeUp delay={0.18} className="space-y-8 pt-8 border-t border-white/10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
                  {t('contact.locationLabel')}
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-base font-medium text-white">
                  <MapPin size={15} className="text-electric" />
                  <span>{t('contact.locationValue')}</span>
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 mb-4">
                  {t('contact.linksLabel')}
                </p>
                <ul className="divide-y divide-white/10 border-t border-b border-white/10">
                  {SOCIAL_LINKS.map((link) => (
                    <li key={link.platform}>
                      <a
                        href={link.url}
                        target={link.platform === 'Email' ? undefined : '_blank'}
                        rel={link.platform === 'Email' ? undefined : 'noopener noreferrer'}
                        className="group flex items-center justify-between py-3.5 text-sm sm:text-base text-white/80 hover:text-white transition-colors"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45 w-24">
                            {link.platform}
                          </span>
                          <span className="group-hover:text-electric transition-colors break-all">
                            {link.label}
                          </span>
                        </div>
                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-white/40 transition-all duration-300 group-hover:text-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>

          {/* Colonne droite : formulaire contrasté avec protection anti-spam */}
          <FadeUp delay={0.15} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-graphite-soft border border-white/12 rounded-sm p-6 sm:p-10 space-y-6"
            >
              {/* Champ honeypot anti-spam caché aux utilisateurs légitimes */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-botcheck">Ne pas remplir ce champ</label>
                <input
                  id="contact-botcheck"
                  name="botcheck"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.botcheck}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 mb-2.5"
                  >
                    {t('contact.form.nameLabel')} *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t('contact.form.namePlaceholder')}
                    className="w-full bg-graphite border border-white/14 rounded-sm px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-electric transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 mb-2.5"
                  >
                    {t('contact.form.emailLabel')} *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('contact.form.emailPlaceholder')}
                    className="w-full bg-graphite border border-white/14 rounded-sm px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-electric transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 mb-2.5"
                >
                  {t('contact.form.subjectLabel')} *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={160}
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={t('contact.form.subjectPlaceholder')}
                  className="w-full bg-graphite border border-white/14 rounded-sm px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-electric transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 mb-2.5"
                >
                  {t('contact.form.messageLabel')} *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  maxLength={2500}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t('contact.form.messagePlaceholder')}
                  className="w-full bg-graphite border border-white/14 rounded-sm px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-electric transition-colors resize-none"
                />
              </div>

              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className={`flex items-start gap-3 rounded-sm border px-4 py-3 text-sm ${
                    status === 'success'
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                      : 'border-red-400/30 bg-red-400/10 text-red-300'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-electric px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-electric-dark disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    <span>{t('contact.form.sending')}</span>
                  </>
                ) : (
                  <>
                    <span>{t('contact.form.submit')}</span>
                    <Send
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </>
                )}
              </button>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

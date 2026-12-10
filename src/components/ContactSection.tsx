import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Palette,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, UI_COPY } from '../data/profile';

export const ContactSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState('pm-interview');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${name || 'Visitor'} (${organization || 'N/A'})`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganization: ${organization}\nTopic: ${topic}\n\nMessage:\n${message}`,
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(
        lang === 'zh'
          ? '請填寫姓名、Email 與訊息內容。'
          : 'Please complete your name, email, and message.',
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(
        lang === 'zh'
          ? '請輸入有效的 Email 格式。'
          : 'Please enter a valid email address.',
      );
      return;
    }

    const isLocalhost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    if (isLocalhost) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    try {
      const formBody = new URLSearchParams({
        'form-name': 'contact',
        name: name.trim(),
        email: email.trim(),
        organization: organization.trim(),
        topic,
        message: message.trim(),
      }).toString();

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody,
      });

      if (!res.ok) {
        throw new Error('Submission failed');
      }
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setError('');
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 mx-auto max-w-[1100px] px-4 pt-16 pb-36 sm:px-6"
    >
      <div className="mb-10 max-w-2xl">
        <p className="font-mono-num text-[11px] font-semibold tracking-widest text-[#1A6FD1] uppercase">
          {t(UI_COPY.sections.contactEyebrow)}
        </p>
        <h2 className="display-headline mt-2">
          {lang === 'zh' ? (
            <>
              歡迎面試邀約與合作交流，
              <span className="display-headline-muted">
                隨時透過 Email 或表單聯繫我。
              </span>
            </>
          ) : (
            <>
              Open to interviews & collaborations,{' '}
              <span className="display-headline-muted">
                reach out anytime via email or the form below.
              </span>
            </>
          )}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Direct Channels */}
        <div className="cofounder-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <h3 className="text-lg font-semibold text-[#202020]">
              {t(UI_COPY.sections.contactTitle)}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5A5755]">
              {t(UI_COPY.sections.contactSubtitle)}
            </p>

            <div className="mt-6 space-y-3">
              {/* Email Row */}
              <div className="cofounder-recessed flex items-center justify-between gap-2 rounded-xl px-4 py-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="h-4 w-4 shrink-0 text-[#1A6FD1]" />
                  <div className="truncate">
                    <div className="text-[11px] font-semibold text-[#5A5755]">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate text-sm font-semibold text-[#202020] hover:text-[#1A6FD1]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#202020] hover:border-[#1A6FD1]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2E7D52]" />
                      <span className="text-[#2E7D52]">
                        {t(UI_COPY.hero.copied)}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{lang === 'zh' ? '複製' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cofounder-recessed flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-white"
              >
                <div>
                  <div className="text-[11px] font-semibold text-[#5A5755]">
                    LinkedIn
                  </div>
                  <div className="text-sm font-semibold text-[#202020]">
                    {lang === 'zh'
                      ? '程政仁 Ren Cheng · 職涯檔案'
                      : 'Ren Cheng · LinkedIn Profile'}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#5A5755]" />
              </a>

              {/* Linktree */}
              <a
                href={PROFILE.linktreeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cofounder-recessed flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-white"
              >
                <div className="flex items-center gap-3">
                  <Palette className="h-4 w-4 text-[#1A6FD1]" />
                  <div>
                    <div className="text-[11px] font-semibold text-[#5A5755]">
                      Linktree
                    </div>
                    <div className="text-sm font-semibold text-[#202020]">
                      {lang === 'zh'
                        ? '平面設計與品牌型錄作品集'
                        : 'Graphic Design & Collateral Portfolio'}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#5A5755]" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-black/[0.07] pt-4 text-xs text-[#5A5755]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {t(PROFILE.location)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#1A6FD1]" />
              {lang === 'zh' ? '隱私保護模式' : 'Privacy Protected'}
            </span>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="cofounder-card p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex h-full flex-col items-start justify-center py-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2E7D52]/12 text-[#2E7D52]">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#202020]">
                {lang === 'zh'
                  ? '感謝你的訊息！表單內容已準備完成'
                  : 'Message Prepared Successfully'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5755]">
                {lang === 'zh'
                  ? '目前在本地預覽模式下不會直接寄出後端郵件；若要立即送達，可直接點擊下方按鈕以 Email 寄出（或待部署至 Netlify 後即會自動啟用雲端收件）。'
                  : 'In local preview mode, no backend email is dispatched automatically. Click below to open a pre-filled email immediately, or deploy to Netlify for automatic cloud form handling.'}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildMailtoHref()}
                  className="btn-cofounder-dark inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                >
                  <Mail className="h-4 w-4" />
                  {lang === 'zh'
                    ? '使用 Email 用戶端寄出'
                    : 'Send via Email Client'}
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#202020] hover:border-black/30"
                >
                  {lang === 'zh' ? '再寫一則訊息' : 'Write Another Message'}
                </button>
              </div>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don’t fill this out if you’re human: <input name="bot-field" />
                </label>
              </p>

              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#202020]">
                  {lang === 'zh' ? '站內留言表單' : 'Direct Message Form'}
                </h3>
                <span className="text-xs text-[#5A5755]">
                  {lang === 'zh' ? '* 為必填欄位' : '* Required'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#202020]"
                  >
                    {lang === 'zh' ? '您的稱呼 *' : 'Your Name *'}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      lang === 'zh' ? '例如：林小姐 / Alex' : 'e.g., Alex Lin'
                    }
                    className="cofounder-recessed mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm text-[#202020] placeholder:text-[#8C8984] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#202020]"
                  >
                    {lang === 'zh' ? '聯絡 Email *' : 'Email Address *'}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="cofounder-recessed mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm text-[#202020] placeholder:text-[#8C8984] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-semibold text-[#202020]"
                  >
                    {lang === 'zh'
                      ? '公司／單位（選填）'
                      : 'Company / Organization'}
                  </label>
                  <input
                    id="contact-org"
                    name="organization"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder={
                      lang === 'zh' ? '企業名稱或團隊' : 'Company or team name'
                    }
                    className="cofounder-recessed mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm text-[#202020] placeholder:text-[#8C8984] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-[#202020]"
                  >
                    {lang === 'zh' ? '洽詢主題' : 'Topic'}
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="cofounder-recessed mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm text-[#202020] focus:bg-white focus:outline-none"
                  >
                    <option value="pm-interview">
                      {lang === 'zh'
                        ? 'PM / 商業分析職缺面試邀約'
                        : 'PM / Business Analyst Interview'}
                    </option>
                    <option value="project-collab">
                      {lang === 'zh'
                        ? '數據分析 / 專案顧問合作'
                        : 'Analytics / Consulting Collaboration'}
                    </option>
                    <option value="general">
                      {lang === 'zh' ? '其他交流與聯繫' : 'General Inquiry'}
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#202020]"
                >
                  {lang === 'zh' ? '訊息內容 *' : 'Message *'}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'zh'
                      ? '歡迎留下職缺資訊、面試時間或交流主題...'
                      : 'Share role details, interview availability, or collaboration ideas...'
                  }
                  className="cofounder-recessed mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm text-[#202020] placeholder:text-[#8C8984] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#B33A4A]/25 bg-[#B33A4A]/8 px-3 py-2 text-xs font-semibold text-[#B33A4A]"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 sm:flex-row-reverse">
                <span className="text-[11px] text-[#5A5755]">
                  {lang === 'zh'
                    ? '已內建 Netlify Forms 支援，亦提供 Email 直寄備援'
                    : 'Netlify Forms ready with direct email fallback'}
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="pixel-btn pixel-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting
                    ? lang === 'zh'
                      ? '傳送中...'
                      : 'Sending...'
                    : lang === 'zh'
                      ? '送出訊息'
                      : 'Send Message'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

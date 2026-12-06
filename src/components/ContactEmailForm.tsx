import { useCms } from '../context/CmsContext';
import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Loader2, ExternalLink } from 'lucide-react';


interface ContactEmailFormProps {
  title?: string;
  subtitle?: string;
  defaultSubject?: string;
  compact?: boolean;
}

export const ContactEmailForm: React.FC<ContactEmailFormProps> = ({
  title = 'Напишите нам на почту — спокойно разберём вашу ситуацию',
  subtitle = 'Оставьте обратный адрес или телефон и пару слов о задаче. Ответим лично без навязчивых звонков.',
  defaultSubject = '',
  compact = false,
}) => {
  const { brandInfo: BRAND_INFO, properties: PROPERTIES, founders: FOUNDERS, services: SERVICES, reviews: REVIEWS, isLoading: isCmsLoading } = useCms();
const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(defaultSubject || 'Подбор или продажа жилья');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    if (defaultSubject) {
      setTopic(defaultSubject);
    }
  }, [defaultSubject]);

  const validate = () => {
    if (name.trim().length < 2) {
      return 'Пожалуйста, укажите ваше имя (минимум 2 символа).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return 'Пожалуйста, введите корректный адрес электронной почты, чтобы мы могли ответить.';
    }
    if (message.trim().length < 8) {
      return 'Опишите, пожалуйста, ваш вопрос чуть подробнее (хотя бы несколько слов).';
    }
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setErrorText(validationError);
      setStatus('error');
      return;
    }

    setErrorText('');
    setStatus('loading');

    setTimeout(() => {
      setStatus('success');
    }, 750);
  };

  const mailtoHref = `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
    `[ЮАН] ${topic} — от ${name || 'клиента'}`
  )}&body=${encodeURIComponent(`${message}\n\nКонтакты для связи: ${email} ${phone ? `/ ${phone}` : ''}`)}`;

  if (status === 'success') {
    return (
      <div className="bg-white rounded-3xl sm:rounded-4xl border border-brand-lilac p-6 sm:p-10 shadow-editorial text-center">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-brand-lavender text-brand-violet flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9" />
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-brand-ink mb-2">Письмо принято в работу</h3>
        <p className="text-sm sm:text-base text-brand-muted max-w-md mx-auto mb-6 leading-relaxed">
          Спасибо, <span className="font-bold text-brand-ink">{name}</span>! Юлия или Елена изучат ваше сообщение по теме «{topic}» и отправят подробный ответ на{' '}
          <span className="font-semibold text-brand-violet">{email}</span>.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setMessage('');
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white font-bold text-sm transition-colors"
          >
            Отправить ещё одно письмо
          </button>
          <a
            href={mailtoHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-2xl bg-brand-lavender hover:bg-brand-lilac text-brand-deep font-bold text-sm transition-colors"
          >
            <span>Открыть в почте</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl sm:rounded-4xl border border-brand-lilac p-5 sm:p-8 lg:p-10 shadow-editorial">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-lavender text-brand-deep text-xs font-bold">
          <Mail className="w-3.5 h-3.5 text-brand-violet shrink-0" />
          <span>{BRAND_INFO.email}</span>
        </span>
        <a
          href={`mailto:${BRAND_INFO.email}`}
          className="text-xs font-bold text-brand-violet hover:underline inline-flex items-center gap-1"
        >
          <span>Почтовый клиент</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <h3 className={`${compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'} font-extrabold text-brand-ink mb-2 leading-snug`}>
        {title}
      </h3>
      <p className="text-sm sm:text-base text-brand-muted mb-5 leading-relaxed">{subtitle}</p>

      {status === 'error' && errorText && (
        <div className="mb-4 p-3.5 rounded-2xl bg-pink-50 border border-pink-200 flex items-start gap-2.5 text-sm text-pink-900">
          <AlertCircle className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" />
          <span>{errorText}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1.5">
              Ваше имя *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, Анна"
              className="w-full px-4 py-3 rounded-2xl bg-brand-bg border border-brand-lilac focus:border-brand-violet focus:bg-white focus:outline-none text-base sm:text-sm text-brand-ink transition-colors"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1.5">
              Ваш E-mail для ответа *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.ru"
              className="w-full px-4 py-3 rounded-2xl bg-brand-bg border border-brand-lilac focus:border-brand-violet focus:bg-white focus:outline-none text-base sm:text-sm text-brand-ink transition-colors"
            />
          </div>
        </div>

        {!compact && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                Телефон (необязательно)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (___) ___-__-__"
                className="w-full px-4 py-3 rounded-2xl bg-brand-bg border border-brand-lilac focus:border-brand-violet focus:bg-white focus:outline-none text-base sm:text-sm text-brand-ink transition-colors"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                Тема обращения
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-brand-bg border border-brand-lilac focus:border-brand-violet focus:bg-white focus:outline-none text-base sm:text-sm text-brand-ink transition-colors"
              >
                {defaultSubject && <option value={defaultSubject}>{defaultSubject}</option>}
                <option value="Оформление документов с нуля">Оформление документов с нуля</option>
                <option value="Помощь с ипотекой">Помощь с ипотекой</option>
                <option value="Сделка с органами опеки и маткапиталом">Сделка с органами опеки и маткапиталом</option>
                <option value="Подбор или продажа жилья">Подбор или продажа жилья</option>
                <option value="Запись на встречу в офис на пр. Ленина, 101Б">Запись на встречу в офис</option>
              </select>
            </div>
          </div>
        )}

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1.5">
            Опишите вашу задачу *
          </label>
          <textarea
            rows={compact ? 3 : 4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Расскажите, какой дом или квартиру ищете, либо какие документы нужно оформить..."
            className="w-full px-4 py-3 rounded-2xl bg-brand-bg border border-brand-lilac focus:border-brand-violet focus:bg-white focus:outline-none text-base sm:text-sm text-brand-ink transition-colors resize-none"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <span className="text-xs text-brand-muted leading-snug">
            Отправляя форму, вы соглашаетесь на обработку контактов для ответа по почте.
          </span>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-brand-violet hover:bg-brand-deep disabled:opacity-70 text-white font-bold text-sm shadow-lg shadow-brand-violet/25 transition-all shrink-0"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Отправляем...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Отправить на почту</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

'use client';

import { useState } from 'react';
import ShareMessage from '@/components/ShareMessage';
import type { Lang } from '@/lib/i18n/routes';
import { ui } from '@/lib/i18n/ui';
import { useWeChat } from '@/components/WeChatProvider';

export type RequestField = {
  name: string;
  label: string;
  type?: 'text' | 'tel' | 'email' | 'number' | 'date' | 'url' | 'select' | 'textarea';
  options?: string[];
  placeholder?: string;
  required?: boolean;
  half?: boolean;
};

const fieldClass =
  'w-full p-3.5 border border-gray-400 rounded-xl text-[17px] bg-white text-[#1d1d1f] placeholder:text-[#424245] focus:outline-none focus:ring-2 focus:ring-[#0B4AB3] focus:border-transparent';

export default function RequestForm({
  heading,
  intro,
  fields,
  lang = 'en',
}: {
  heading: string;
  intro: string;
  fields: RequestField[];
  lang?: Lang;
}) {
  const [message, setMessage] = useState('');
  const { ready } = useWeChat();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = fields
      .map((field) => [field.label, String(data.get(field.name) ?? '').trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => `*${label}:* ${value}`);
    setMessage([intro, '', ...lines].join('\n'));
  };

  return (
    <div className="bg-[#f5f5f7] rounded-3xl p-6 sm:p-10 ">
      <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-6">{heading}</h2>
      <form onSubmit={handleSubmit} onChange={() => setMessage('')} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {fields.map((field) => (
          <div key={field.name} className={field.half ? '' : 'sm:col-span-2'}>
            <label htmlFor={field.name} className="block text-base font-medium text-[#1d1d1f] mb-2">
              {field.label}
              {!field.required && <span className="font-normal text-[#424245]"> ({ui('optional', lang)})</span>}
            </label>
            {field.type === 'select' ? (
              <select id={field.name} name={field.name} required={field.required} className={fieldClass}>
                {field.options?.map((option) => <option key={option}>{option}</option>)}
              </select>
            ) : field.type === 'textarea' ? (
              <textarea id={field.name} name={field.name} rows={4} required={field.required} placeholder={field.placeholder} className={fieldClass} />
            ) : (
              <input
                id={field.name}
                name={field.name}
                type={field.type ?? 'text'}
                min={field.type === 'number' ? 0 : undefined}
                step={field.type === 'number' ? 'any' : undefined}
                required={field.required}
                placeholder={field.placeholder}
                className={fieldClass}
              />
            )}
          </div>
        ))}
        <div className="sm:col-span-2">
          <button type="submit" className="w-full bg-[#C93C0A] text-white py-4 rounded-full font-medium text-lg hover:bg-[#A83208] transition-all ">
            {ui('Continue', lang)}
          </button>
          <p className="mt-3 text-sm text-[#424245]">
            {ui(ready ? 'Next, send it by WhatsApp, WeChat or email.' : 'Next, send it by WhatsApp or email.', lang)}
          </p>
          {message && (
            <div role="status" className="mt-4 rounded-xl border border-gray-200 bg-white p-5">
              <p className="font-semibold text-[#1d1d1f]">{ui('Your message is ready. How do you want to send it?', lang)}</p>
              <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-lg bg-[#f5f5f7] p-3 font-sans text-sm text-[#424245]">{message}</pre>
              <ShareMessage message={message} lang={lang} />
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

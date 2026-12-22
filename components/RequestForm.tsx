'use client';

import { useState } from 'react';
import ShareMessage from '@/components/ShareMessage';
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
  'w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F05A28] focus:border-transparent';

export default function RequestForm({
  heading,
  intro,
  fields,
}: {
  heading: string;
  intro: string;
  fields: RequestField[];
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
    <div className="bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-lg">
      <h2 className="text-2xl font-bold text-[#002060] mb-6">{heading}</h2>
      <form onSubmit={handleSubmit} onChange={() => setMessage('')} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {fields.map((field) => (
          <div key={field.name} className={field.half ? '' : 'sm:col-span-2'}>
            <label htmlFor={field.name} className="block text-sm font-bold text-gray-700 mb-2">
              {field.label}
              {!field.required && <span className="font-normal text-gray-500"> (optional)</span>}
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
          <button type="submit" className="w-full bg-[#F05A28] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#d94e1f] transition-all shadow-lg">
            Prepare my message
          </button>
          <p className="mt-3 text-sm text-gray-600">
            {ready ? 'Next, choose WhatsApp, WeChat or email.' : 'Next, choose WhatsApp or email.'} Nothing is sent until you send it yourself.
          </p>
          {message && (
            <div role="status" className="mt-4 rounded-xl border border-gray-200 bg-white p-5">
              <p className="font-bold text-[#002060]">Your message is ready. How do you want to send it?</p>
              <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-lg bg-gray-50 p-3 font-sans text-sm text-gray-700">{message}</pre>
              <ShareMessage message={message} />
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

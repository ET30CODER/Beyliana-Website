'use client';

import { useState } from 'react';
import { copyText } from '@/components/CopyButton';
import WeChatCard from '@/components/WeChatCard';
import { useWeChat } from '@/components/WeChatProvider';
import type { Lang } from '@/lib/i18n/routes';
import { ui } from '@/lib/i18n/ui';
import { site, whatsappLink } from '@/lib/site';

/* For people who are new to importing: choose a time, then send a ready message by WhatsApp, WeChat or email.
   The hours are the opening hours in Ethiopia (9:00 to 17:00). */
const times = [
  { id: 'morning', label: 'Morning, 9 AM to 12 PM', message: 'Please call me back in the morning, 9 AM to 12 PM in Addis Ababa.' },
  { id: 'afternoon', label: 'Afternoon, 1 PM to 5 PM', message: 'Please call me back in the afternoon, 1 PM to 5 PM in Addis Ababa.' },
  { id: 'write', label: 'No call, write to me', message: 'Please answer me here in writing.' },
];

export default function CallBack({ lang }: { lang: Lang }) {
  const [time, setTime] = useState(times[0]);
  const [weChat, setWeChat] = useState(false);
  const { ready } = useWeChat();
  const message = [ui('Hi Beyliana, I am new to importing and I have questions.', lang), ui(time.message, lang), '', `${ui('My name', lang)}: `, `${ui('My phone number', lang)}: `, `${ui('My question', lang)}: `].join('\n');
  const way = 'inline-flex min-h-[52px] flex-1 items-center justify-center rounded-full px-6 py-3 text-[17px] font-medium';
  return (
    <div>
      <p id="call-time" className="font-medium text-[#1d1d1f]">{ui('When should we call you back?', lang)}</p>
      <div role="group" aria-labelledby="call-time" className="mt-3 flex flex-wrap gap-2.5">
        {times.map((item) => <button key={item.id} type="button" aria-pressed={item.id === time.id} onClick={() => setTime(item)} className={`min-h-11 rounded-full border-2 bg-white px-5 py-2 text-base font-medium text-[#1d1d1f] ${item.id === time.id ? 'border-[#0B4AB3]' : 'border-gray-200 hover:border-gray-400'}`}>{ui(item.label, lang)}</button>)}
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={`${way} bg-[#25D366] text-[#052e16] hover:bg-[#1EBE5A]`}>{ui('WhatsApp', lang)}</a>
        {ready && <button type="button" aria-expanded={weChat} onClick={() => { void copyText(message); setWeChat(!weChat); }} className={`${way} border border-[#1d1d1f] bg-white text-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white`}>{ui('WeChat', lang)}</button>}
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(ui('I am new to importing', lang))}&body=${encodeURIComponent(message)}`} className={`${way} border border-[#1d1d1f] bg-white text-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white`}>{ui('Email', lang)}</a>
      </div>
      {weChat && <div className="mt-5"><p className="mb-3 text-base text-[#1d1d1f]" aria-live="polite">{ui('Your message is copied. Add us on WeChat and paste it.', lang)}</p><WeChatCard lang={lang} /></div>}
    </div>
  );
}

'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import WeChatCard from '@/components/WeChatCard';
import type { Lang } from '@/lib/i18n/routes';
import { ui } from '@/lib/i18n/ui';
import { useWeChat } from '@/components/WeChatProvider';
import { phones, whatsappLink } from '@/lib/site';

export default function ContactFloat({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const { ready } = useWeChat();
  const pathname = usePathname();
  if (pathname.endsWith('/contact')) return null;
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 print:hidden">
      {open && (
        <div id="chat-panel" className="w-72 max-h-[75vh] overflow-y-auto rounded-3xl border border-gray-200 bg-[#f5f5f7] p-4  space-y-3">
          {phones(lang).map((phone) => (
            <div key={phone.number} className="rounded-3xl bg-white p-4">
              <p className="font-semibold text-[#1d1d1f]">{ui(phone.country, lang)}</p>
              <p className="text-[#424245]">{phone.display}</p>
              <div className="mt-3 flex gap-2">
                <a href={whatsappLink(undefined, phone.number)} target="_blank" rel="noopener noreferrer" aria-label={`${ui('WhatsApp', lang)}: ${phone.display}`} className="flex-1 rounded-full bg-[#25D366] px-3 py-2.5 text-center font-semibold text-[#052e16]">{ui('WhatsApp', lang)}</a>
                {phone.call && <a href={`tel:+${phone.number}`} aria-label={`${ui('Call', lang)}: ${phone.display}`} className="flex-1 rounded-full border border-[#1d1d1f] px-3 py-2.5 text-center font-semibold text-[#1d1d1f]">{ui('Call', lang)}</a>}
              </div>
            </div>
          ))}
          <WeChatCard lang={lang} />
        </div>
      )}
      <button type="button" aria-expanded={open} aria-controls="chat-panel" onClick={() => setOpen(!open)} className="rounded-full bg-[#1d1d1f] px-5 py-3 font-semibold text-white shadow-xl  hover:bg-black">
        {open ? ui('Close', lang) : ready ? <><span className="sm:hidden">{ui('Chat', lang)}</span><span className="hidden sm:inline">{ui('WhatsApp / WeChat', lang)}</span></> : ui('Chat with us', lang)}
      </button>
    </div>
  );
}

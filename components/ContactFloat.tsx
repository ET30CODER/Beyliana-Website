'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import WeChatCard from '@/components/WeChatCard';
import type { Lang } from '@/lib/i18n/routes';
import { ui } from '@/lib/i18n/ui';
import { useWeChat } from '@/components/WeChatProvider';
import { site, whatsappLink } from '@/lib/site';

export default function ContactFloat({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const { ready } = useWeChat();
  const pathname = usePathname();
  if (pathname.endsWith('/contact')) return null;
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 print:hidden">
      {open && (
        <div id="chat-panel" className="w-72 max-h-[75vh] overflow-y-auto rounded-3xl border border-gray-200 bg-[#f5f5f7] p-4  space-y-3">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-[#25D366] px-4 py-3 text-center font-semibold text-[#052e16]">{ui('Chat on WhatsApp', lang)}</a>
          <WeChatCard lang={lang} />
          <a href={`tel:+${site.whatsappNumber}`} className="block rounded-full border border-[#1d1d1f] bg-white px-4 py-3 text-center font-semibold text-[#1d1d1f]">{ui('Call', lang)} {site.phoneDisplay}</a>
        </div>
      )}
      <button type="button" aria-expanded={open} aria-controls="chat-panel" onClick={() => setOpen(!open)} className="rounded-full bg-[#1d1d1f] px-5 py-3 font-semibold text-white shadow-xl  hover:bg-black">
        {open ? ui('Close', lang) : ready ? <><span className="sm:hidden">{ui('Chat', lang)}</span><span className="hidden sm:inline">{ui('WhatsApp / WeChat', lang)}</span></> : ui('Chat with us', lang)}
      </button>
    </div>
  );
}

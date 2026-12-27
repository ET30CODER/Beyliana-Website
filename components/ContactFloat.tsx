'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import WeChatCard from '@/components/WeChatCard';
import { useWeChat } from '@/components/WeChatProvider';
import { site, whatsappLink } from '@/lib/site';

export default function ContactFloat() {
  const [open, setOpen] = useState(false);
  const { ready } = useWeChat();
  const pathname = usePathname();
  if (pathname === '/contact') return null;
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 print:hidden">
      {open && (
        <div id="chat-panel" className="w-72 max-h-[75vh] overflow-y-auto rounded-2xl border border-gray-200 bg-gray-50 p-4 shadow-2xl space-y-3">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-[#25D366] px-4 py-3 text-center font-bold text-[#052e16]">Chat on WhatsApp</a>
          <WeChatCard />
          <a href={`tel:+${site.whatsappNumber}`} className="block rounded-lg border border-[#002060] bg-white px-4 py-3 text-center font-bold text-[#002060]">Call {site.phoneDisplay}</a>
        </div>
      )}
      <button type="button" aria-expanded={open} aria-controls="chat-panel" onClick={() => setOpen(!open)} className="rounded-full bg-[#002060] px-5 py-3 font-bold text-white shadow-xl ring-2 ring-white hover:bg-[#003080]">
        {open ? 'Close' : ready ? <><span className="sm:hidden">Chat</span><span className="hidden sm:inline">WhatsApp / WeChat</span></> : 'Chat with us'}
      </button>
    </div>
  );
}

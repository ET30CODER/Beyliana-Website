'use client';

import CopyButton from '@/components/CopyButton';
import type { Lang } from '@/lib/i18n/routes';
import { ui } from '@/lib/i18n/ui';
import { useWeChat } from '@/components/WeChatProvider';
import { site, whatsappLink } from '@/lib/site';

/* Sends a prepared message by WhatsApp, WeChat (copy and paste) or email. */
export default function ShareMessage({ message, lang = 'en' }: { message: string; lang?: Lang }) {
  const { ready, id } = useWeChat();
  const button = 'flex items-center justify-center rounded-full px-4 py-3 text-sm font-semibold text-center';
  return (
    <div className="mt-6">
      <p className="mb-3 text-sm font-semibold text-[#1d1d1f]">{ui('Send it to us', lang)}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={`${button} bg-[#25D366] text-[#052e16]`}>{ui('WhatsApp', lang)}</a>
        <CopyButton text={message} label={ui(ready ? 'Copy for WeChat' : 'Copy message', lang)} done={ui(ready ? 'Copied. Paste it in WeChat' : 'Copied', lang)} failed={ui('Copy failed', lang)} className={`${button} ${ready ? 'border border-[#1d1d1f] text-[#1d1d1f]' : 'border border-gray-300 text-[#424245]'}`} />
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(ui('Quote request', lang))}&body=${encodeURIComponent(message)}`} className={`${button} border border-gray-300 text-[#424245]`}>{ui('Email', lang)}</a>
      </div>
      {ready && id && <p className="mt-2 text-xs text-[#424245]">{ui('Our WeChat ID', lang)}: {id}</p>}
    </div>
  );
}

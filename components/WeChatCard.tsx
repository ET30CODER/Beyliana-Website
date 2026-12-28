'use client';

import CopyButton from '@/components/CopyButton';
import { useWeChat } from '@/components/WeChatProvider';
import type { Lang } from '@/lib/i18n/routes';
import { ui } from '@/lib/i18n/ui';

export default function WeChatCard({ lang = 'en' }: { lang?: Lang }) {
  const { id, qr, ready } = useWeChat();
  if (!ready) return null;
  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-6 text-center">
      <h3 className="text-xl font-semibold text-[#1d1d1f]">{ui('WeChat', lang)}</h3>
      {qr && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={qr} alt={ui('WeChat QR code', lang)} className="mx-auto mt-4 w-52 h-auto rounded-lg" />
      )}
      {id && <p className="mt-4 text-[#424245]">{ui('WeChat ID', lang)}: <strong className="text-[#1d1d1f] break-all">{id}</strong></p>}
      <p className="mt-2 text-sm text-[#424245]">
        {ui(qr ? 'Scan with WeChat. On your phone, press and hold the code inside WeChat, or save it and scan it from your photos.' : 'Search for this ID in WeChat to add us.', lang)}
      </p>
      {id && <CopyButton text={id} label={ui('Copy WeChat ID', lang)} done={ui('Copied', lang)} failed={ui('Copy failed', lang)} className="mt-4 w-full rounded-full bg-[#25D366] px-4 py-3 font-medium text-[#052e16]" />}
    </div>
  );
}

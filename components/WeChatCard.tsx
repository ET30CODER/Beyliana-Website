'use client';

import CopyButton from '@/components/CopyButton';
import { useWeChat } from '@/components/WeChatProvider';

export default function WeChatCard({ chinese = false }: { chinese?: boolean }) {
  const { id, qr, ready } = useWeChat();
  if (!ready) return null;
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
      <h3 className="text-xl font-bold text-[#002060]">{chinese ? '微信' : 'WeChat'}</h3>
      {qr && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={qr} alt={chinese ? '微信二维码' : 'WeChat QR code'} className="mx-auto mt-4 w-52 h-auto rounded-lg" />
      )}
      {id && <p className="mt-4 text-gray-700">{chinese ? '微信号' : 'WeChat ID'}: <strong className="text-gray-900 break-all">{id}</strong></p>}
      <p className="mt-2 text-sm text-gray-600">
        {chinese
          ? qr ? '扫描或长按二维码添加我们' : '在微信中搜索此微信号'
          : qr ? 'Scan with WeChat. On your phone, press and hold the code inside WeChat, or save it and scan it from your photos.' : 'Search for this ID in WeChat to add us.'}
      </p>
      {id && <CopyButton text={id} label={chinese ? '复制微信号' : 'Copy WeChat ID'} done={chinese ? '已复制' : 'Copied'} className="mt-4 w-full rounded-lg bg-[#07C160] px-4 py-3 font-bold text-white hover:bg-[#06a551]" />}
    </div>
  );
}

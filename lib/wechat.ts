import fs from 'node:fs';
import path from 'node:path';
import { site } from '@/lib/site';

export type WeChatInfo = { id: string; qr: string | null };

/* Runs on the server while the site is built. */
export function getWeChat(): WeChatInfo {
  const file = ['wechat-qr.png', 'wechat-qr.jpg', 'wechat-qr.jpeg', 'wechat-qr.webp'].find((name) =>
    fs.existsSync(path.join(process.cwd(), 'public', 'images', name)),
  );
  return { id: site.wechatId, qr: file ? `/images/${file}` : null };
}

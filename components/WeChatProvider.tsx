'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { WeChatInfo } from '@/lib/wechat';

const WeChatContext = createContext<WeChatInfo>({ id: '', qr: null });

export function WeChatProvider({ value, children }: { value: WeChatInfo; children: ReactNode }) {
  return <WeChatContext.Provider value={value}>{children}</WeChatContext.Provider>;
}

export function useWeChat() {
  const info = useContext(WeChatContext);
  return { ...info, ready: Boolean(info.id || info.qr) };
}

/*
 * All business details live here. Change them once and every page updates.
 */
export const site = {
  name: 'Beyliana',
  legalName: 'Yiwu Beyliana Trading Company Limited',
  // The one place the public address is set. next.config.ts sends the old vercel.app address here.
  url: 'https://beyliana.com',
  // Tells search engines when the main pages last changed. Update it after real content changes.
  updated: '2026-12-29',
  email: 'contactbeyliana@gmail.com',
  phoneDisplay: '+86 152 5899 4802',
  whatsappNumber: '8615258994802',
  // The Addis Ababa office. WhatsApp only: never show it as a number to call.
  ethiopiaPhoneDisplay: '+251 91 148 3521',
  ethiopiaNumber: '251911483521',
  // WeChat: add the ID here. For the QR code, save the image from WeChat as
  // public/images/wechat-qr.png (or .jpg) and it appears automatically.
  wechatId: '',

  // Payment methods customers can really use, for example:
  // ['Bank transfer', 'WeChat Pay', 'Alipay']
  paymentMethods: [] as string[],

  // Registration details that customers can check, for example:
  // { label: 'China business licence (USCC)', value: '9133...' }
  registrations: [] as { label: string; value: string }[],

  chinaAddress:
    'Room 2601-51, Zhongfu Building 4, Futian District, Yiwu, Zhejiang, China',
  ethiopiaAddress:
    'Kidus Complex, Room KR-G2-07, Kirkos Sub-City, Addis Ababa',

  // Switch to true only when the names on the About page are confirmed.
  showTeam: false,

  // Add confirmed figures here to show them on the home page, for example:
  // { label: 'Construction Companies', value: '80+' }
  customerStats: [] as { label: string; value: string }[],
};

/* Both offices, the one nearest to the reader first. call: false means WhatsApp only. */
export function phones(lang: 'en' | 'am' | 'zh') {
  const list = [
    { country: 'Ethiopia', display: site.ethiopiaPhoneDisplay, number: site.ethiopiaNumber, call: false },
    { country: 'China', display: site.phoneDisplay, number: site.whatsappNumber, call: true },
  ];
  return lang === 'zh' ? list.reverse() : list;
}

export function whatsappLink(message?: string, number = site.whatsappNumber) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

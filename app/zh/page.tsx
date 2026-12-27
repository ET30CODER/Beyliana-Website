import type { Metadata } from 'next';
import WeChatCard from '@/components/WeChatCard';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/zh', languages: { en: '/', am: '/am', 'zh-CN': '/zh', 'x-default': '/' } },
  title: 'Beyliana | 中国至埃塞俄比亚采购服务',
  description: 'Beyliana 为埃塞俄比亚买家提供中国采购、验货、集货、运输和清关服务。欢迎中国工厂和供应商联系我们。',
};

const services = [
  { title: '采购与供应商核实', text: '根据买家需求寻找工厂、比较报价并核实供应商。' },
  { title: '验货与集货', text: '装柜前检查数量、规格和包装，并将多家供应商的货物集中发运。' },
  { title: '海运与空运', text: '海运经吉布提转运至埃塞俄比亚，也可安排空运至亚的斯亚贝巴。' },
  { title: '清关与配送', text: '协助准备埃塞俄比亚清关文件，并安排当地配送。' },
];

const details = ['产品名称、规格和图片', '单价、起订量和交货期', '每箱数量、尺寸和重量', '工厂所在城市', '营业执照及产品证书（如有）'];

export default function ChinesePage() {
  return (
    <div lang="zh-CN">
      <section className="text-[#1d1d1f] py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-semibold">连接中国工厂与埃塞俄比亚市场</h1>
        <p className="mt-5 text-lg text-[#424245] max-w-2xl mx-auto">我们为埃塞俄比亚买家提供采购、验货、运输和清关服务，欢迎中国工厂和供应商与我们联系。</p>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-[#1d1d1f] mb-8">我们的服务</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((item) => (
              <div key={item.title} className="rounded-3xl bg-[#f5f5f7] p-6">
                <h3 className="text-xl font-semibold text-[#1d1d1f]">{item.title}</h3>
                <p className="mt-2 text-[#424245] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-semibold text-[#1d1d1f] mb-4">供应商合作</h2>
            <p className="text-[#424245] mb-4">联系我们时，请提供以下资料：</p>
            <ul className="list-disc pl-6 space-y-2 text-[#424245]">{details.map((item) => <li key={item}>{item}</li>)}</ul>
            <h2 className="text-2xl font-semibold text-[#1d1d1f] mt-10 mb-3">联系方式</h2>
            <p className="text-[#424245]">电话：<a className="underline" href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a></p>
            <p className="text-[#424245] mt-2 break-all">邮箱：<a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="text-[#424245] mt-2">公司：{site.legalName}</p>
            <p className="text-[#424245] mt-2">地址：{site.chinaAddress}</p>
          </div>
          <WeChatCard chinese />
        </div>
      </section>
    </div>
  );
}

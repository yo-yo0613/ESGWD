import { useState, useEffect } from 'react';
import SubPageLayout from '../components/SubPageLayout';
import { useLanguage } from '../context/LanguageContext';
import { loadConfig } from '../utils/configLoader';

interface SocialPost {
  platform: 'facebook' | 'instagram';
  date: string;
  author: string;
  content: string;
  content_en: string;
  img?: string;
  likes: number;
}

export default function SocialSharePage() {
  const { language } = useLanguage();
  const bi = (zh: string, en: string) => language === 'en' ? en : zh;

  const [socialLinks, setSocialLinks] = useState({
    facebook: 'https://www.facebook.com/esgwd',
    instagram: 'https://www.instagram.com/esgwd_org/'
  });

  useEffect(() => {
    const fetchLinks = async () => {
      const data = await loadConfig<any>('social_links');
      if (data) {
        setSocialLinks(data);
      }
    };
    fetchLinks();
  }, []);

  const posts: SocialPost[] = [
    {
      platform: 'facebook',
      date: '2026-06-25',
      author: bi('世界公民數位治理基金會 World Citizens & Digital Governance', 'World Citizens & Digital Governance'),
      content: '【2026 金恆獎得獎企業名單揭曉】恭喜所有在誠信治理、環境永續取得卓越成就的典範企業！評審報告與頒獎典禮精采剪影已發布於官方網站，讓我們攜手並進，邁向淨零未來！🌱💪',
      content_en: '【2026 Golden Constant Awards Winner List Released】Congratulations to all exemplary enterprises with outstanding achievements in integrity governance and environmental sustainability! Assessment report and awards ceremony highlights have been released on the official website. Let’s join hands towards a net-zero future! 🌱💪',
      img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600&auto=format&fit=crop',
      likes: 148
    },
    {
      platform: 'instagram',
      date: '2026-06-22',
      author: 'worldcitizen_tw',
      content: '感謝全台超過50所國民小學共同響應「良善素養教育計畫」！善行手冊與善行挑戰小卡在課堂上引起了極大迴響，看到孩子們開心地主動關懷身邊的人，就是我們持續前進的最大動力！❤️🏫🎒',
      content_en: 'Thanks to over 50 elementary schools in Taiwan for joining the "Goodness Literacy Education Project"! The Goodness Booklet and Challenge cards have received huge feedback in classrooms. Seeing children initiate care for others is our biggest motivation! ❤️🏫🎒',
      img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop',
      likes: 215
    }
  ];

  return (
    <SubPageLayout>
      <div className="space-y-12 animate-fade-in">
        {/* Breadcrumb / Title */}
        <div className="border-b border-slate-200 pb-6">
          <span className="text-xs font-bold text-brand-orange uppercase tracking-widest block mb-2">
            {bi('社群分享', 'Social Share')}
          </span>
          <h1 className="text-3xl md:text-4xl font-heading font-black text-slate-800 tracking-wide">
            {bi('社群最新動態 (Social Feed)', 'Official Social Feed')}
          </h1>
        </div>

        {/* Intro */}
        <p className="text-slate-600 leading-relaxed text-sm max-w-3xl font-light">
          {bi(
            '歡迎關注我們的官方社群專頁。此處會同步更新我們在 Facebook 及 Instagram 發布的最新公益成果與倡議消息。',
            'Welcome to our official social media channels. Here you can find real-time highlights and updates on our public welfare achievements and sustainability advocacy from Facebook and Instagram.'
          )}
        </p>

        {/* Feed layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow duration-300">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white ${
                    post.platform === 'facebook' ? 'bg-[#1877F2]' : 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]'
                  }`}>
                    {post.platform === 'facebook' ? (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    )}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-800">{post.author}</h3>
                    <span className="text-[10px] text-slate-400 font-semibold block">{post.date}</span>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  post.platform === 'facebook' ? 'bg-blue-100 text-blue-800' : 'bg-pink-100 text-pink-800'
                }`}>
                  {post.platform}
                </span>
              </div>
              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <p className="text-slate-600 text-xs leading-relaxed white-space-pre-line font-light">
                  {bi(post.content, post.content_en)}
                </p>
                {post.img && (
                  <div className="aspect-[16/9] w-full rounded-2xl bg-slate-50 overflow-hidden mt-4">
                    <img src={post.img} alt="post media" className="object-cover w-full h-full" />
                  </div>
                )}
              </div>
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-bold">
                <span>❤️ {post.likes} {bi('個讚', 'Likes')}</span>
                <a 
                  href={post.platform === 'facebook' ? socialLinks.facebook : socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-orange hover:underline flex items-center space-x-1"
                >
                  <span>{bi('前往原文', 'View Post')}</span>
                  <span>&rarr;</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SubPageLayout>
  );
}

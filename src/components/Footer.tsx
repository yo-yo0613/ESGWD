import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { loadConfig } from '../utils/configLoader';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const { language, t } = useLanguage();

  const [socialLinks, setSocialLinks] = useState({
    facebook: 'https://www.facebook.com/esgwd',
    instagram: 'https://www.instagram.com/esgwd_org/',
    youtube: 'https://www.youtube.com/channel/UC9Ng0Pf0hRQghvZQde8aGXg',
    linkedin: 'https://www.linkedin.com/company/esgwd',
    line: 'https://line.me/ti/g2/WMHkOVxPfVW6OdtUG6fBnnELHPHsmec9F2k-5Q?utm_source=invitation&utm_medium=link_copy&utm_campaign=default',
    podcast: 'https://podcasts.apple.com/us/podcast/%E8%89%AF%E5%96%84%E5%85%AC%E6%B0%91%E5%9C%8B/id1610299276'
  });

  useEffect(() => {
    const fetchLinks = async () => {
      const links = await loadConfig<any>('social_links');
      if (links) {
        setSocialLinks(links);
      }
    };
    fetchLinks();
  }, []);

  const quickLinks = [
    { id: 'hero', name: t('footer.link.home') },
    { id: 'projects', name: t('footer.link.projects') },
    { id: 'news', name: t('footer.link.news') },
    { id: 'sponsors', name: t('footer.link.sponsors') },
    { id: 'publications', name: t('footer.link.publications') },
    { id: 'donate', name: t('footer.link.donate') },
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Info */}
        <div className="space-y-4">
          <div className="flex items-center cursor-pointer group py-1" onClick={() => onNavigate('hero')}>
            <img 
              src="/logo-footer.png" 
              alt="ESG世界公民數位治理基金會 Logo" 
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />
          </div>
          <p className="text-sm text-slate-450 leading-relaxed pt-2 font-light">
            {t('footer.desc')}
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {socialLinks.facebook && (
              <a 
                href={socialLinks.facebook} 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#1877F2] hover:text-white transition-all duration-300" 
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
                </svg>
              </a>
            )}
            {socialLinks.instagram && (
              <a 
                href={socialLinks.instagram} 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#E1306C] hover:text-white transition-all duration-300" 
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            )}
            {socialLinks.youtube && (
              <a 
                href={socialLinks.youtube} 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#FF0000] hover:text-white transition-all duration-300" 
                aria-label="Youtube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.388.511a3.002 3.002 0 0 0-2.11 2.107C0 8.021 0 12 0 12s0 3.979.502 5.837a3.002 3.002 0 0 0 2.11 2.107C4.495 20.455 12 20.455 12 20.455s7.505 0 9.388-.511a3.002 3.002 0 0 0 2.11-2.107C24 15.979 24 12 24 12s0-3.979-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            )}
            {socialLinks.linkedin && (
              <a 
                href={socialLinks.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#0077B5] hover:text-white transition-all duration-300" 
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            )}
            {socialLinks.line && (
              <a 
                href={socialLinks.line} 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#06C755] hover:text-white transition-all duration-300" 
                aria-label="LINE"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 10.304c0-5.369-5.383-9.738-12-9.738-6.616 0-12 4.369-12 9.738 0 4.814 4.269 8.846 10.036 9.586.391.084.922.258 1.057.592.12.3.077.769.038 1.073-.17 1.336-.5 5.39-.5 5.39s-.167 1.154.693.63c.86-.525 5.545-3.255 7.561-5.599 1.545-1.765 2.115-3.297 2.115-4.577v-6.073c0-.063.003-.125.003-.188.003.011 0-.012 0-.026zm-17.99 2.875h-1.63c-.347 0-.629-.283-.629-.629v-4.148c0-.347.282-.63.629-.63h1.63c.347 0 .63.283.63.63v.356c0 .347-.283.629-.63.629h-.644v.903h.644c.347 0 .63.283.63.63v.356c0 .347-.283.63-.63.63zm3.766 0c0 .347-.283.629-.63.629h-.356c-.347 0-.63-.283-.63-.629v-4.148c0-.347.283-.63.63-.63h.356c.347 0 .63.283.63.63v4.148zm4.723 0h-1.346l-1.428-1.921v1.292c0 .347-.283.629-.63.629h-.356c-.347 0-.63-.283-.63-.629v-4.148c0-.347.283-.63.63-.63h.356c.347 0 .63.283.63.63v1.272l1.411-1.899h1.363c.338 0 .546.331.422.644l-1.378 1.835 1.517 2.039c.148.337-.069.693-.413.693zm3.266 0h-1.63c-.347 0-.63-.282-.63-.629v-4.148c0-.347.283-.63.63-.63h1.63c.347 0 .629.283.629.63v.356c0 .347-.282.629-.629.629h-.644v.903h.644c.347 0 .629.283.629.63v.356c0 .347-.282.629-.629.629z"/>
                </svg>
              </a>
            )}
            {socialLinks.podcast && (
              <a 
                href={socialLinks.podcast} 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#872EC4] hover:text-white transition-all duration-300" 
                aria-label="Podcast"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z"></path>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold text-base mb-6 tracking-wide relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-brand-amber">
            {t('footer.links.title')}
          </h4>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => onNavigate(link.id)}
                  className="hover:text-brand-amber hover:translate-x-1 transition-all duration-300 text-left font-light"
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-white font-semibold text-base mb-6 tracking-wide relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-brand-amber">
            {t('footer.contact.title')}
          </h4>
          <ul className="space-y-3 text-sm font-light">
            <li className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 text-brand-amber shrink-0 mt-1" />
              <span>{t('footer.contact.address')}</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-brand-amber shrink-0" />
              <span>{t('footer.contact.phone')}</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-brand-amber shrink-0" />
              <span>{t('footer.email')}</span>
            </li>
          </ul>
        </div>

        {/* Newsletter / Certification */}
        <div className="space-y-4">
          <h4 className="text-white font-semibold text-base mb-6 tracking-wide relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-brand-amber">
            {t('footer.cert.title')}
          </h4>
          <p className="text-sm text-slate-400 leading-relaxed font-light">
            {t('footer.cert.desc')}
          </p>
          <div className="pt-2">
            <span className="inline-block px-3 py-1.5 rounded bg-slate-950 border border-slate-800 text-xs font-semibold text-brand-amber tracking-wider">
              {t('footer.cert.code')}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 space-y-4 md:space-y-0">
        <div>
          {t('footer.rights')}
        </div>
        <div className="flex items-center space-x-1 font-light">
          <span>{language === 'en' ? 'Protecting Earth with Love & Wisdom' : '用愛與智慧'}</span>
          <Heart className="w-3.5 h-3.5 text-brand-orange fill-brand-orange animate-pulse" />
          <span>{language === 'en' ? 'Leading Twin Transition' : '守護地球，引領雙軸轉型'}</span>
        </div>
      </div>
    </footer>
  );
}


import React from 'react';
import { WebsiteConfig, SiteSection } from '../types';
import * as Icons from 'lucide-react';

interface PreviewProps {
  config: WebsiteConfig;
}

const IconRenderer: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
};

const SectionRenderer: React.FC<{ section: SiteSection; theme: WebsiteConfig['theme'] }> = ({ section, theme }) => {
  const primaryBg = `bg-${theme.primaryColor}`;
  const primaryText = `text-${theme.primaryColor}`;

  switch (section.type) {
    case 'hero':
      return (
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2 text-center lg:text-left">
                <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
                  {section.title}
                </h1>
                <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                  {section.subtitle}
                </p>
                {section.cta && (
                  <button className={`px-8 py-4 rounded-full font-bold text-white transition-all transform hover:scale-105 shadow-xl ${primaryBg}`}>
                    {section.cta.text}
                  </button>
                )}
              </div>
              <div className="lg:w-1/2">
                {section.imageUrl ? (
                  <img src={section.imageUrl} alt={section.title} className="rounded-2xl shadow-2xl w-full object-cover aspect-video" />
                ) : (
                  <div className="bg-slate-200 animate-pulse rounded-2xl w-full aspect-video flex items-center justify-center">
                    <Icons.Image className="w-12 h-12 text-slate-400" />
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-slate-100/50 skew-x-12 transform translate-x-1/2"></div>
        </section>
      );

    case 'features':
      return (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">{section.title}</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">{section.subtitle}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {section.items?.map((item, idx) => (
                <div key={idx} className="p-8 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all hover:shadow-lg group">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${primaryBg} bg-opacity-10 ${primaryText}`}>
                    <IconRenderer name={item.icon} className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'about':
      return (
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 order-2 lg:order-1">
                {section.imageUrl ? (
                  <img src={section.imageUrl} alt={section.title} className="rounded-2xl shadow-xl w-full" />
                ) : (
                  <div className="bg-slate-200 animate-pulse rounded-2xl aspect-square w-full"></div>
                )}
              </div>
              <div className="lg:w-1/2 order-1 lg:order-2">
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">{section.title}</h2>
                <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">
                  {section.content}
                </p>
              </div>
            </div>
          </div>
        </section>
      );

    case 'testimonials':
      return (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-12">{section.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items?.map((t, idx) => (
                <div key={idx} className="p-8 bg-slate-50 rounded-2xl text-left">
                  <Icons.Quote className={`mb-4 w-8 h-8 opacity-20 ${primaryText}`} />
                  <p className="text-slate-600 italic mb-6">"{t.description}"</p>
                  <div className="font-bold text-slate-900">{t.title}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'footer':
      return (
        <footer className="py-12 bg-slate-900 text-white">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-2xl font-bold">{section.title}</div>
            <div className="text-slate-400">© {new Date().getFullYear()} All rights reserved.</div>
            <div className="flex gap-6">
              <Icons.Twitter className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
              <Icons.Github className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
              <Icons.Linkedin className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </footer>
      );

    default:
      return null;
  }
};

export const Preview: React.FC<PreviewProps> = ({ config }) => {
  return (
    <div className={`min-h-screen ${config.theme.darkMode ? 'dark' : ''}`}>
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <nav className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter text-slate-900">
            {config.name}
          </div>
          <div className="hidden md:flex gap-8 items-center font-medium text-slate-600">
            <a href="#" className="hover:text-slate-900 transition-colors">Home</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#" className="hover:text-slate-900 transition-colors">About</a>
            <button className={`px-5 py-2 rounded-full text-white font-semibold transition-all hover:shadow-md bg-${config.theme.primaryColor}`}>
              Get Started
            </button>
          </div>
        </nav>
      </header>
      <main className="pt-16">
        {config.sections.map((section, idx) => (
          <SectionRenderer key={idx} section={section} theme={config.theme} />
        ))}
      </main>
    </div>
  );
};

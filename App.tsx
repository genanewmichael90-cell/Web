
import React, { useState, useCallback, useEffect } from 'react';
import { WebsiteConfig, GenerationStatus } from './types';
import { generateWebsiteStructure, generateImageForSection } from './services/gemini';
import { Preview } from './components/Preview';
import { Sparkles, ArrowRight, Wand2, Monitor, Code, Layout, Globe, ChevronRight, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState<GenerationStatus>('idle');
  const [config, setConfig] = useState<WebsiteConfig | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setStatus('generating_structure');
    setError(null);
    
    try {
      const siteConfig = await generateWebsiteStructure(prompt);
      setConfig(siteConfig);
      setStatus('generating_images');
      
      // Generate images in parallel
      const updatedSections = await Promise.all(
        siteConfig.sections.map(async (section) => {
          if (section.imagePrompt) {
            const url = await generateImageForSection(section.imagePrompt);
            return { ...section, imageUrl: url || undefined };
          }
          return section;
        })
      );
      
      setConfig({ ...siteConfig, sections: updatedSections });
      setStatus('completed');
    } catch (err) {
      console.error(err);
      setError("Failed to generate website. Please check your API key and try again.");
      setStatus('error');
    }
  };

  const reset = () => {
    setStatus('idle');
    setConfig(null);
    setPrompt('');
  };

  if (status !== 'idle' && config) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="fixed top-4 right-4 z-[100] flex gap-2">
          <button 
            onClick={() => setViewMode(viewMode === 'preview' ? 'code' : 'preview')}
            className="bg-white px-4 py-2 rounded-lg shadow-lg border border-slate-200 flex items-center gap-2 font-medium hover:bg-slate-50"
          >
            {viewMode === 'preview' ? <Code className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
            {viewMode === 'preview' ? 'View Code' : 'View Preview'}
          </button>
          <button 
            onClick={reset}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 font-medium hover:bg-slate-800"
          >
            <Wand2 className="w-4 h-4" />
            New Project
          </button>
        </div>

        {status === 'generating_images' && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-2xl border border-indigo-100 flex items-center gap-4">
            <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
            <div>
              <div className="font-bold text-slate-900">Crafting Visuals</div>
              <div className="text-sm text-slate-500">AI is generating custom imagery for your brand...</div>
            </div>
          </div>
        )}

        {viewMode === 'preview' ? (
          <Preview config={config} />
        ) : (
          <div className="p-12 container mx-auto">
             <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                   <h2 className="text-white font-bold text-xl flex items-center gap-2">
                      <Code className="text-indigo-400" />
                      React + Tailwind Source
                   </h2>
                   <button className="text-slate-400 hover:text-white transition-colors">Copy Code</button>
                </div>
                <pre className="text-indigo-300 overflow-x-auto font-mono text-sm leading-relaxed p-6 bg-slate-950 rounded-xl border border-slate-800">
                  {`import React from 'react';\n\n// Generated Website Configuration\nconst config = ${JSON.stringify(config, null, 2)};\n\n// Use this config with your React components!`}
                </pre>
             </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-indigo-200/30 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-200/30 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4"></div>

      <header className="relative container mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-2 text-2xl font-black tracking-tighter text-slate-900 group cursor-default">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white rotate-3 group-hover:rotate-0 transition-transform">
            <Globe className="w-6 h-6" />
          </div>
          Architect
        </div>
        <div className="hidden md:flex gap-4">
          <button className="text-slate-600 font-medium hover:text-indigo-600 transition-colors">Pricing</button>
          <button className="text-slate-600 font-medium hover:text-indigo-600 transition-colors">Showcase</button>
          <button className="bg-slate-900 text-white px-6 py-2 rounded-full font-bold hover:bg-slate-800 transition-all">Sign In</button>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center relative container mx-auto px-6">
        <div className="max-w-4xl w-full text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-bold mb-8 animate-bounce">
            <Sparkles className="w-4 h-4" />
            Next-Gen AI Website Builder
          </div>
          
          <h1 className="text-6xl lg:text-8xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
            Your Vision <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-gradient">Coded Instantly.</span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Stop worrying about layout, copy, and images. Just describe your idea, and Architect builds a stunning, production-ready landing page in seconds.
          </p>

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-0 bg-indigo-600 blur-[40px] opacity-20 group-focus-within:opacity-40 transition-opacity"></div>
            <div className="relative flex p-2 bg-white rounded-2xl shadow-2xl border border-slate-200">
              <input 
                type="text" 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="A luxury eco-friendly resort in Bali..."
                className="flex-grow bg-transparent px-6 py-4 outline-none text-lg text-slate-800 placeholder:text-slate-400"
              />
              <button 
                onClick={handleGenerate}
                disabled={status !== 'idle'}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all disabled:opacity-50"
              >
                {status === 'generating_structure' ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Build Site
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-slate-400">
             <div className="flex items-center gap-2"><Layout className="w-5 h-5" /> Smart Layouts</div>
             <div className="flex items-center gap-2"><Sparkles className="w-5 h-5" /> AI Copywriting</div>
             <div className="flex items-center gap-2"><Globe className="w-5 h-5" /> SEO Optimized</div>
          </div>

          {error && (
            <div className="mt-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl font-medium">
              {error}
            </div>
          )}
        </div>
      </main>

      <footer className="py-12 text-center text-slate-400 text-sm">
        Built with ❤️ and Gemini API. No credit card required.
      </footer>
    </div>
  );
};

export default App;

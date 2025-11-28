import { ShoppingCart, Sparkles } from 'lucide-react';
import { translations } from '../i18n/translations';

interface HeroProps {
  lang: 'fr' | 'ar';
}

export default function Hero({ lang }: HeroProps) {
  const t = translations[lang];

  return (
    <section className="relative bg-gradient-to-br from-toy-purple via-toy-orange to-toy-blue min-h-[600px] flex items-center overflow-hidden" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full animate-bounce"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-white rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-white rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Sparkles className="w-16 h-16 text-yellow-300 animate-pulse" />
          </div>
          <h1 className="text-6xl md:text-7xl font-baloo font-bold text-white mb-6 drop-shadow-lg">
            {t.hero.title}
          </h1>
          <p className="text-2xl md:text-3xl font-baloo text-white mb-8">
            {t.hero.subtitle}
          </p>
          <p className="text-lg text-white/90 mb-8 font-inter">
            {t.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-toy-purple px-8 py-4 rounded-full font-baloo font-bold text-xl hover:scale-105 transform transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2">
              <ShoppingCart className="w-6 h-6" />
              {t.hero.ctaPrimary}
            </button>
            <button className="bg-toy-orange text-white px-8 py-4 rounded-full font-baloo font-bold text-xl hover:scale-105 transform transition-all shadow-xl hover:shadow-2xl">
              {t.hero.ctaSecondary}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

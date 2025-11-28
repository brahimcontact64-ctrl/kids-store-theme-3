import { Sparkles, Gift, TrendingDown } from 'lucide-react';
import { translations } from '../i18n/translations';

interface OffersBannerProps {
  lang: 'fr' | 'ar';
}

export default function OffersBanner({ lang }: OffersBannerProps) {
  const t = translations[lang];

  return (
    <section className="py-16 bg-gradient-to-r from-toy-orange via-toy-purple to-toy-blue relative overflow-hidden" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-5 left-10 w-20 h-20 bg-white rounded-full animate-bounce"></div>
        <div className="absolute top-20 right-20 w-16 h-16 bg-white rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 left-1/3 w-24 h-24 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-20 right-1/4 w-14 h-14 bg-white rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-4 mb-6">
            <Sparkles className="w-12 h-12 text-yellow-300 animate-pulse" />
            <Gift className="w-12 h-12 text-white animate-bounce" />
            <Sparkles className="w-12 h-12 text-yellow-300 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <h2 className="text-6xl font-baloo font-bold text-white mb-6 drop-shadow-lg">
            {t.offers.title}
          </h2>

          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border-4 border-white/40 mb-6 inline-block">
            <div className="flex items-center justify-center gap-3 mb-3">
              <TrendingDown className="w-8 h-8 text-white" />
              <span className="text-6xl font-baloo font-bold text-white">{t.offers.discount}</span>
            </div>
            <p className="text-2xl font-baloo text-white">
              {t.offers.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-toy-purple px-8 py-4 rounded-full font-baloo font-bold text-xl hover:scale-105 transform transition-all shadow-xl hover:shadow-2xl">
              {t.offers.ctaPrimary}
            </button>
            <button className="bg-toy-orange text-white px-8 py-4 rounded-full font-baloo font-bold text-xl hover:scale-105 transform transition-all shadow-xl hover:shadow-2xl border-4 border-white">
              {t.offers.ctaSecondary}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

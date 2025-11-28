import { ShoppingCart, Menu, Search, Heart } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { translations } from '../i18n/translations';

interface HeaderProps {
  lang: 'fr' | 'ar';
}

export default function Header({ lang }: HeaderProps) {
  const t = translations[lang];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-toy-purple to-toy-orange rounded-full flex items-center justify-center">
              <span className="text-white font-baloo font-bold text-xl">K</span>
            </div>
            <div>
              <h1 className="text-2xl font-baloo font-bold text-toy-purple">
                {t.header.logo}
              </h1>
              <p className="text-xs text-gray-600 font-inter">{t.header.tagline}</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-toy-purple font-baloo font-semibold transition-colors">
              {t.header.nav.home}
            </a>
            <a href="#" className="text-gray-700 hover:text-toy-purple font-baloo font-semibold transition-colors">
              {t.header.nav.categories}
            </a>
            <a href="#" className="text-gray-700 hover:text-toy-purple font-baloo font-semibold transition-colors">
              {t.header.nav.new}
            </a>
            <a href="#" className="text-gray-700 hover:text-toy-purple font-baloo font-semibold transition-colors">
              {t.header.nav.offers}
            </a>
            <a href="#" className="text-gray-700 hover:text-toy-purple font-baloo font-semibold transition-colors">
              {t.header.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button className="p-2 hover:bg-toy-blue/10 rounded-full transition-colors">
              <Search className="w-6 h-6 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-toy-blue/10 rounded-full transition-colors">
              <Heart className="w-6 h-6 text-gray-700" />
            </button>
            <button className="relative p-2 hover:bg-toy-blue/10 rounded-full transition-colors">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              <span className={`absolute ${lang === 'ar' ? '-left-1' : '-right-1'} -top-1 bg-toy-orange text-white w-5 h-5 rounded-full text-xs flex items-center justify-center font-baloo font-bold`}>
                3
              </span>
            </button>
            <button className="lg:hidden p-2 hover:bg-toy-blue/10 rounded-full transition-colors">
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

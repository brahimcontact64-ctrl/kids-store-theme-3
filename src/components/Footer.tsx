import { Phone, Instagram, MapPin, Mail, TruckIcon } from 'lucide-react';
import { translations } from '../i18n/translations';

interface FooterProps {
  lang: 'fr' | 'ar';
}

export default function Footer({ lang }: FooterProps) {
  const t = translations[lang];

  return (
    <footer className="bg-gradient-to-br from-toy-purple to-toy-orange text-white" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-toy-purple font-baloo font-bold text-xl">K</span>
              </div>
              <div>
                <h3 className="text-2xl font-baloo font-bold">KidsToys DZ</h3>
              </div>
            </div>
            <p className="text-white/90 font-inter">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h4 className="text-xl font-baloo font-bold mb-4">{t.footer.contact}</h4>
            <div className="space-y-3">
              <a href="https://wa.me/213XXXXXXXXX" className="flex items-center gap-3 hover:text-toy-blue transition-colors">
                <Phone className="w-5 h-5" />
                <span className="font-inter">{t.footer.whatsapp}</span>
              </a>
              <a href="https://instagram.com/kidstoydz" className="flex items-center gap-3 hover:text-toy-blue transition-colors">
                <Instagram className="w-5 h-5" />
                <span className="font-inter">@kidstoydz</span>
              </a>
              <a href="mailto:contact@kidstoydz.com" className="flex items-center gap-3 hover:text-toy-blue transition-colors">
                <Mail className="w-5 h-5" />
                <span className="font-inter">contact@kidstoydz.com</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-baloo font-bold mb-4">{t.footer.delivery}</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <TruckIcon className="w-5 h-5 mt-1" />
                <div>
                  <p className="font-baloo font-semibold">{t.footer.deliveryHome}</p>
                  <p className="text-sm text-white/80 font-inter">{t.footer.deliveryArea}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1" />
                <div>
                  <p className="font-baloo font-semibold">{t.footer.stores}</p>
                  <p className="text-sm text-white/80 font-inter">{t.footer.storesCities}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-baloo font-bold mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-toy-blue transition-colors font-inter">
                  {t.footer.about}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-toy-blue transition-colors font-inter">
                  {t.footer.terms}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-toy-blue transition-colors font-inter">
                  {t.footer.returns}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-toy-blue transition-colors font-inter">
                  {t.footer.faq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/90 font-inter">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

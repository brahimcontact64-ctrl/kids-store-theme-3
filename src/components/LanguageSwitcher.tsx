import { useNavigate, useLocation } from 'react-router-dom';
import { Languages } from 'lucide-react';

export default function LanguageSwitcher() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentLang = location.pathname.startsWith('/ar') ? 'ar' : 'fr';

  const switchLanguage = (lang: 'fr' | 'ar') => {
    const currentPath = location.pathname;
    let newPath = currentPath;

    if (currentLang === 'fr' && lang === 'ar') {
      newPath = currentPath.replace('/fr', '/ar');
    } else if (currentLang === 'ar' && lang === 'fr') {
      newPath = currentPath.replace('/ar', '/fr');
    }

    navigate(newPath);
  };

  return (
    <div className="flex items-center gap-2 bg-toy-blue/10 rounded-full px-4 py-2">
      <Languages className="w-4 h-4 text-toy-purple" />
      <button
        onClick={() => switchLanguage('fr')}
        className={`font-baloo font-bold transition-colors ${
          currentLang === 'fr' ? 'text-toy-purple' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        FR
      </button>
      <span className="text-gray-400">|</span>
      <button
        onClick={() => switchLanguage('ar')}
        className={`font-baloo font-bold transition-colors ${
          currentLang === 'ar' ? 'text-toy-purple' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        AR
      </button>
    </div>
  );
}

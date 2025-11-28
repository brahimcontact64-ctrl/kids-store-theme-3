import { Puzzle, GamepadIcon, TreePine, Gift, Baby } from 'lucide-react';
import { translations } from '../i18n/translations';

const categories = [
  { id: 1, icon: Baby, color: 'bg-toy-purple', key: 'toys' as const },
  { id: 2, icon: Puzzle, color: 'bg-toy-orange', key: 'puzzles' as const },
  { id: 3, icon: GamepadIcon, color: 'bg-toy-blue', key: 'learning' as const },
  { id: 4, icon: TreePine, color: 'bg-green-500', key: 'outdoor' as const },
  { id: 5, icon: Gift, color: 'bg-pink-500', key: 'gifts' as const },
];

interface CategoriesProps {
  lang: 'fr' | 'ar';
}

export default function Categories({ lang }: CategoriesProps) {
  const t = translations[lang];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-toy-blue/10" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-baloo font-bold text-center mb-12 text-toy-purple">
          {t.categories.title}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border-4 border-transparent hover:border-toy-purple"
              >
                <div className={`${category.color} w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-lg font-baloo font-bold text-gray-800 text-center">
                  {t.categories.items[category.key]}
                </h3>
                <div className="absolute inset-0 bg-gradient-to-br from-toy-purple/0 to-toy-orange/0 group-hover:from-toy-purple/5 group-hover:to-toy-orange/5 rounded-3xl transition-all duration-300"></div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

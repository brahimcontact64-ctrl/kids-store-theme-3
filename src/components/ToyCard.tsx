import { ShoppingCart, Heart } from 'lucide-react';

interface ToyCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  age: string;
  category: string;
  lang: 'fr' | 'ar';
}

export default function ToyCard({ name, price, image, age, category, lang }: ToyCardProps) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border-4 border-toy-blue/20 hover:border-toy-purple" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="relative overflow-hidden bg-gradient-to-br from-toy-blue/10 to-toy-purple/10 aspect-square">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <button className={`absolute top-4 ${lang === 'ar' ? 'left-4' : 'right-4'} bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-toy-orange hover:text-white transition-colors shadow-lg`}>
          <Heart className="w-5 h-5" />
        </button>
        <div className={`absolute top-4 ${lang === 'ar' ? 'right-4' : 'left-4'} bg-toy-orange text-white px-3 py-1 rounded-full text-sm font-baloo font-bold shadow-lg`}>
          {category}
        </div>
      </div>

      <div className="p-5">
        <div className="mb-2">
          <span className="inline-block bg-toy-blue/20 text-toy-purple px-3 py-1 rounded-full text-xs font-baloo font-bold">
            {age}
          </span>
        </div>
        <h3 className="text-xl font-baloo font-bold text-gray-800 mb-3 group-hover:text-toy-purple transition-colors">
          {name}
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-3xl font-baloo font-bold text-toy-purple">
              {price}
            </span>
            <span className={`text-lg font-baloo text-gray-600 ${lang === 'ar' ? 'mr-1' : 'ml-1'}`}>DZD</span>
          </div>
          <button className="bg-gradient-to-r from-toy-purple to-toy-orange text-white p-3 rounded-full hover:scale-110 transform transition-all shadow-lg hover:shadow-xl">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

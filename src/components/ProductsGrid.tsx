import ToyCard from './ToyCard';
import { translations } from '../i18n/translations';

const productsData = [
  {
    id: 1,
    price: 2500,
    image: 'https://images.pexels.com/photos/298825/pexels-photo-298825.jpeg?auto=compress&cs=tinysrgb&w=800',
    index: 0,
  },
  {
    id: 2,
    price: 1800,
    image: 'https://images.pexels.com/photos/5691598/pexels-photo-5691598.jpeg?auto=compress&cs=tinysrgb&w=800',
    index: 1,
  },
  {
    id: 3,
    price: 3200,
    image: 'https://images.pexels.com/photos/1598122/pexels-photo-1598122.jpeg?auto=compress&cs=tinysrgb&w=800',
    index: 2,
  },
  {
    id: 4,
    price: 1500,
    image: 'https://images.pexels.com/photos/163444/sport-tinner-ball-sport-163444.jpeg?auto=compress&cs=tinysrgb&w=800',
    index: 3,
  },
  {
    id: 5,
    price: 2200,
    image: 'https://images.pexels.com/photos/8486188/pexels-photo-8486188.jpeg?auto=compress&cs=tinysrgb&w=800',
    index: 4,
  },
  {
    id: 6,
    price: 4500,
    image: 'https://images.pexels.com/photos/35619/capri-ford-oldtimer-automotive.jpg?auto=compress&cs=tinysrgb&w=800',
    index: 5,
  },
  {
    id: 7,
    price: 2800,
    image: 'https://images.pexels.com/photos/5063402/pexels-photo-5063402.jpeg?auto=compress&cs=tinysrgb&w=800',
    index: 6,
  },
  {
    id: 8,
    price: 5200,
    image: 'https://images.pexels.com/photos/8486210/pexels-photo-8486210.jpeg?auto=compress&cs=tinysrgb&w=800',
    index: 7,
  },
];

interface ProductsGridProps {
  lang: 'fr' | 'ar';
}

export default function ProductsGrid({ lang }: ProductsGridProps) {
  const t = translations[lang];

  return (
    <section className="py-16 bg-white" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-baloo font-bold text-center mb-12 text-toy-purple">
          {t.products.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {productsData.map((product) => {
            const productInfo = t.products.items[product.index];
            return (
              <ToyCard
                key={product.id}
                id={product.id}
                name={productInfo.name}
                price={product.price}
                image={product.image}
                age={productInfo.age}
                category={productInfo.category}
                lang={lang}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

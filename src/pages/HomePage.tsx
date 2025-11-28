import Header from '../components/Header';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import ProductsGrid from '../components/ProductsGrid';
import OffersBanner from '../components/OffersBanner';
import Footer from '../components/Footer';

interface HomePageProps {
  lang: 'fr' | 'ar';
}

export default function HomePage({ lang }: HomePageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header lang={lang} />
      <Hero lang={lang} />
      <Categories lang={lang} />
      <ProductsGrid lang={lang} />
      <OffersBanner lang={lang} />
      <Footer lang={lang} />
    </div>
  );
}

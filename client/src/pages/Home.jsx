import { useEffect, useState } from 'react';
import PageTransition from '../components/common/PageTransition';
import SEOHead from '../components/common/SEOHead';
import BotanicalHero from '../components/home/BotanicalHero';
import StoryPreview from '../components/home/StoryPreview';
import FeaturedCategories from '../components/home/FeaturedCategories';
import FeaturedProducts from '../components/home/FeaturedProducts';
import EnquiryBanner from '../components/home/EnquiryBanner';
import { publicService } from '../services/publicService';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    let active = true;

    publicService
      .getCategories()
      .then((data) => {
        if (active) setCategories(data || []);
      })
      .catch(() => {});

    publicService
      .getProducts({ featured: 'true', limit: 6 })
      .then((res) => {
        if (active) setFeaturedProducts(res.data || []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingProducts(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <PageTransition>
      <SEOHead />
      <BotanicalHero />
      <StoryPreview />
      <FeaturedCategories categories={categories} />
      <FeaturedProducts products={featuredProducts} loading={loadingProducts} />
      <EnquiryBanner />
    </PageTransition>
  );
}

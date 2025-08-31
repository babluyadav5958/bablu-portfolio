import NavigationHeader from '@/components/NavigationHeader';
import Hero from '@/components/Hero';
import FeaturedWork from '@/components/FeaturedWork';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      <Hero />
      <FeaturedWork />
    </div>
  );
};

export default Index;

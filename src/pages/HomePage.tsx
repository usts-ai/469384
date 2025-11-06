import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Categories from '../components/Categories';
import ProductGrid from '../components/ProductGrid';
import Stats from '../components/Stats';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <Categories />
      <ProductGrid />
      <Stats />
      <Footer />
    </div>
  );
};

export default HomePage;

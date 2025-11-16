// src/pages/HomePage.jsx
import HeroSection from "../components/home/HeroSection";

// 1. Terima props baru: onSelectRecipe dan featuredIkan
export default function HomePage({ onNavigate, onSelectRecipe, featuredIkan }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50 pb-20 md:pb-8">
      {/* 2. Teruskan props tersebut ke HeroSection */}
      <HeroSection
        onNavigate={onNavigate}
        onSelectRecipe={onSelectRecipe}
        featuredIkan={featuredIkan}
      />
      <main className="max-w-7xl mx-auto px-4 md:px-8 space-y-12 md:space-y-16">
        {/* ... */}
      </main>
    </div>
  );
}

// src/main.jsx
import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import SplashScreen from "./pages/SplashScreen";
import HomePage from "./pages/HomePage";
import AirTawarPage from "./pages/AirTawarPage";
import AirLautPage from "./pages/AirLautPage";
import ProfilePage from "./pages/ProfilePage";
import DetailPage from "./pages/DetailPage";
import DesktopNavbar from "./components/navbar/DesktopNavbar";
import MobileNavbar from "./components/navbar/MobileNavbar";
import "./index.css";
import PWABadge from "./PWABadge";

// --- 1. IMPOR DATA IKAN ---
import { DataIkanTawar } from "./data/ikanTawar";
import { DataIkanLaut } from "./data/ikanLaut";

function AppRoot() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // --- 2. BUAT DAFTAR IKAN UNGGULAN ---
  // Ambil beberapa ikan untuk ditampilkan di beranda
  const featuredIkan = [
    DataIkanTawar.ikan.ikan2, // Arwana
    DataIkanLaut.ikan.ikan1, // Ikan Badut
    DataIkanLaut.ikan.ikan7, // Hiu Paus (atau ikan lain pilihan Anda)
  ];
  // ------------------------------------

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
    setSelectedRecipe(null);
  };

  const handleSelectRecipe = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleBack = () => {
    setSelectedRecipe(null);
  };

  const renderCurrentPage = () => {
    if (selectedRecipe) {
      return <DetailPage recipe={selectedRecipe} onBack={handleBack} />;
    }

    switch (currentPage) {
      case "home":
        // --- 3. BERIKAN PROPS BARU KE HOMEPAGE ---
        return (
          <HomePage
            onNavigate={handleNavigation}
            onSelectRecipe={handleSelectRecipe}
            featuredIkan={featuredIkan}
          />
        );
      case "air_tawar":
        return <AirTawarPage onSelectRecipe={handleSelectRecipe} />;
      case "air_laut":
        return <AirLautPage onSelectRecipe={handleSelectRecipe} />;
      case "profile":
        return <ProfilePage />;
      default:
        // --- 3. BERIKAN PROPS BARU KE HOMEPAGE ---
        return (
          <HomePage
            onNavigate={handleNavigation}
            onSelectRecipe={handleSelectRecipe}
            featuredIkan={featuredIkan}
          />
        );
    }
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {!selectedRecipe && (
        <>
          <DesktopNavbar
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
          <MobileNavbar
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
        </>
      )}
      <main className="min-h-screen">{renderCurrentPage()}</main>
      <PWABadge />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>
);

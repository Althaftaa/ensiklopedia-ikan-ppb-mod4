// src/components/navbar/DesktopNavbar.jsx
import logoUrl from "../../assets/LOGORN.png";
// Import ikon baru, hapus Heart
import { Fish, Anchor } from "lucide-react";

export default function DesktopNavbar({ currentPage, onNavigate }) {
  const navItems = [
    { id: "home", label: "Beranda" },
    { id: "air_tawar", label: "Air Tawar", icon: Fish }, // Ganti Makanan
    { id: "air_laut", label: "Air Laut", icon: Anchor }, // Ganti Minuman
    // Hapus "Favorit"
    { id: "profile", label: "Profile" },
  ];

  return (
    <nav className="hidden md:block shadow-lg border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      {" "}
      {/* Ubah border-blue-100 jadi border-gray-100 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* ... (Logo Section) ... */}
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent">
              Ensiklopedia
            </h1>
            <h2 className="text-base font-semibold bg-gradient-to-r from-teal-600 via-cyan-500 to-teal-400 bg-clip-text text-transparent -mt-1">
              {" "}
              {/* UBAH WARNA DI SINI */}
              Ikan Indonesia
            </h2>
          </div>
          {/* ... (Akhir Logo Section) ... */}

          {/* Navigation Links */}
          <div className="flex items-center space-x-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center px-4 py-3 text-base font-medium transition-all duration-200 border-b-2 ${
                  currentPage === item.id
                    ? "text-teal-600 border-teal-500" // UBAH WARNA DI SINI
                    : "text-slate-600 border-transparent hover:text-teal-500 hover:border-teal-300" // UBAH WARNA DI SINI
                }`}
              >
                {/* ... (ikon) ... */}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

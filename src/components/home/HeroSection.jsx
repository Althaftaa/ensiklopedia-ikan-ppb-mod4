// src/components/home/HeroSection.jsx
import { Fish, Anchor } from "lucide-react";

// 1. Terima props baru: onSelectRecipe dan featuredIkan
export default function HeroSection({
  onNavigate,
  onSelectRecipe,
  featuredIkan,
}) {
  // Ambil 3 ikan dari prop
  const [mainImage, subImage1, subImage2] = featuredIkan;

  return (
    <section className="relative overflow-hidden min-h-screen md:min-h-[85vh] flex items-center">
      {/* --- Blur Elements --- */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-gradient-to-r from-cyan-400/20 to-teal-400/20 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-32 right-12 w-32 h-32 bg-gradient-to-r from-teal-300/20 to-green-300/20 rounded-full blur-2xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-1/3 right-8 w-24 h-24 bg-gradient-to-r from-cyan-200/30 to-teal-200/30 rounded-full blur-xl animate-pulse"
        style={{ animationDelay: "2.5s" }}
      />
      <div
        className="absolute bottom-1/4 left-16 w-20 h-20 bg-gradient-to-r from-teal-200/25 to-cyan-200/25 rounded-full blur-2xl animate-pulse"
        style={{ animationDelay: "3s" }}
      />

      {/* --- Mobile View (Tetap Sama) --- */}
      <div className="md:hidden relative z-10 w-full px-4 py-8 text-center">
        <div className="mb-4">
          <h2 className="text-2xl font-medium text-slate-800 mb-2">
            Selamat datang di
          </h2>
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-400 via-cyan-300 to-teal-200 transform -skew-y-1 rounded-lg opacity-80"></div>
            <h1 className="relative text-2xl font-bold text-slate-800 px-4 py-2">
              Ensiklopedia Ikan
            </h1>
          </div>
          <p className="text-slate-600 text-base mb-4 mt-4">
            Kekayaan Fauna Air Indonesia
          </p>
          <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed">
            Temukan informasi lengkap mengenai ikan air tawar dan air laut yang
            ada di perairan Indonesia.
          </p>
        </div>
        <div className="flex flex-col space-y-3 max-w-xs mx-auto mt-8">
          <button
            onClick={() => onNavigate("air_tawar")}
            className="bg-gradient-to-r from-cyan-600 to-blue-500 text-white px-6 py-3 rounded-2xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 text-sm"
          >
            <Fish className="w-4 h-4" />
            <span>Ikan Air Tawar</span>
          </button>
          <button
            onClick={() => onNavigate("air_laut")}
            className="bg-gradient-to-r from-teal-600 to-green-500 text-white px-6 py-3 rounded-2xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 text-sm"
          >
            <Anchor className="w-4 h-4" />
            <span>Ikan Air Laut</span>
          </button>
        </div>
      </div>

      {/* --- Desktop View --- */}
      <div className="hidden md:block relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content (Tetap Sama) */}
          <div className="text-center lg:text-left">
            <div className="mb-10">
              <h2 className="text-5xl lg:text-6xl font-medium text-slate-800 mb-4">
                Selamat datang di
              </h2>
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 via-cyan-300 to-teal-200 transform -skew-y-1 rounded-xl opacity-80"></div>
                <h1 className="relative text-5xl lg:text-6xl font-semibold text-slate-800 px-6 py-3 whitespace-nowrap">
                  Ensiklopedia Ikan
                </h1>
              </div>
              <p className="text-2xl text-slate-600 mb-8">
                Kekayaan Fauna Air Indonesia
              </p>
              <p className="text-lg text-slate-500 max-w-lg leading-relaxed">
                Temukan informasi lengkap mengenai ikan air tawar dan air laut
                yang ada di perairan Indonesia. Jelajahi database kami untuk
                mengenal lebih jauh.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button
                onClick={() => onNavigate("air_tawar")}
                className="bg-gradient-to-r from-cyan-600 to-blue-500 text-white px-10 py-5 rounded-2xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 text-lg"
              >
                <Fish className="w-6 h-6" />
                <span>Ikan Air Tawar</span>
              </button>
              <button
                onClick={() => onNavigate("air_laut")}
                className="bg-gradient-to-r from-teal-600 to-green-500 text-white px-10 py-5 rounded-2xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 text-lg"
              >
                <Anchor className="w-6 h-6" />
                <span>Ikan Air Laut</span>
              </button>
            </div>
          </div>

          {/* --- 2. ISI BAGIAN KANAN YANG KOSONG --- */}
          <div className="relative max-w-2xl mx-auto lg:max-w-2xl">
            <div className="space-y-6">
              {/* Gambar Utama (Besar) */}
              <div
                onClick={() => onSelectRecipe(mainImage)}
                className="relative group cursor-pointer"
              >
                <div className="bg-white/15 backdrop-blur-2xl border border-white/25 rounded-3xl overflow-hidden shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/20 transition-all duration-500 hover:scale-105">
                  <div className="w-full h-80 overflow-hidden">
                    <img
                      src={mainImage.image_url}
                      alt={mainImage.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>

              {/* Gambar Tambahan (Kecil) */}
              <div className="grid grid-cols-2 gap-6">
                <div
                  onClick={() => onSelectRecipe(subImage1)}
                  className="relative group cursor-pointer"
                >
                  <div className="bg-white/15 backdrop-blur-2xl border border-white/25 rounded-3xl overflow-hidden shadow-xl shadow-teal-500/10 hover:shadow-teal-500/20 transition-all duration-500 hover:scale-105">
                    <div className="w-full h-40 overflow-hidden">
                      <img
                        src={subImage1.image_url}
                        alt={subImage1.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => onSelectRecipe(subImage2)}
                  className="relative group cursor-pointer"
                >
                  <div className="bg-white/15 backdrop-blur-2xl border border-white/25 rounded-3xl overflow-hidden shadow-xl shadow-blue-500/10 hover:shadow-blue-500/20 transition-all duration-500 hover:scale-105">
                    <div className="w-full h-40 overflow-hidden">
                      <img
                        src={subImage2.image_url}
                        alt={subImage2.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* --- AKHIR BAGIAN KANAN --- */}
        </div>
      </div>
    </section>
  );
}

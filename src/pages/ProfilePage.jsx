// src/pages/ProfilePage.jsx
import { useState, useEffect } from "react";
import { Users, User, MapPin, Code } from "lucide-react"; // Menghapus 'Fish' karena tidak dipakai

// --- DATA ANDA ---
const groupInfo = {
  groupName: "Kelompok 20 - Shift 04",
  course: "Ensiklopedia Ikan Indonesia",
  members: [
    { name: "Althaf Muhammad Taftazani", nim: "21120123120014" },
    { name: "Dimas Agus Saputra", nim: "21120123120038" },
    { name: "Muhammad Arif Maulana", nim: "21120123130111" },
    { name: "Justin Advani", nim: "21120123120031" },
  ],
  location: "Teknik Komputer - Universitas Diponegoro",
};
// ---------------------------------

export default function ProfilePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-8 pb-20 md:pb-8 transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div
          className={`bg-white rounded-3xl shadow-lg p-6 md:p-8 mb-8 flex flex-col md:flex-row items-center gap-6 transform transition-all duration-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          {/* --- BLOK <img ...> SUDAH DIHAPUS DARI SINI ---
           */}

          {/* Mengubah alignment ke 'text-center' agar rapi tanpa gambar */}
          <div className="text-center flex-1">
            <h1 className="text-2xl md:text-4xl font-bold text-slate-800">
              {groupInfo.groupName}
            </h1>
            <p className="text-md text-slate-500">{groupInfo.course}</p>
            <div className="flex items-center justify-center gap-4 mt-2 text-sm text-slate-600">
              <span className="flex items-center gap-1.5">
                <MapPin size={16} /> {groupInfo.location}
              </span>
            </div>
          </div>
        </div>

        {/* Anggota Kelompok Section */}
        <div
          style={{ transitionDelay: `150ms` }}
          className={`bg-white rounded-2xl shadow-md p-6 mb-8 transform transition-all duration-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <h2 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2">
            <Users size={24} className="text-blue-500" />
            Anggota Kelompok
          </h2>
          <div className="space-y-3">
            {groupInfo.members.map((member, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100"
              >
                <User size={20} className="text-slate-500" />
                <div>
                  <p className="font-semibold text-slate-800">{member.name}</p>
                  <p className="text-sm text-slate-500">{member.nim}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

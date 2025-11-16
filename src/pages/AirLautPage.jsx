// src/pages/AirLautPage.jsx
import { useState, useEffect, useMemo } from "react";
import { Search, Anchor } from "lucide-react"; // Ganti ikon
import { DataIkanLaut } from "../data/ikanLaut"; // Ganti sumber data
import RecipeGrid from "../components/makanan/RecipeGrid";
import Pagination from "../components/common/Pagination";

export default function AirLautPage({ onSelectRecipe }) {
  // Hapus props favorit
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const allIkanLaut = useMemo(() => {
    return Object.values(DataIkanLaut.ikan).map((item) => ({
      ...item,
      type: "Air Laut", // Set tipe
    }));
  }, []);

  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const finalFiltered =
      searchQuery.trim() === ""
        ? allIkanLaut
        : allIkanLaut.filter((item) =>
            item.name.toLowerCase().includes(lowercasedQuery)
          );

    setFilteredRecipes(finalFiltered);
    setCurrentPage(1);
  }, [searchQuery, allIkanLaut]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRecipes.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="mb-8 md:mb-12">
          <div className="relative max-w-lg mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari ikan air laut..." // Ubah placeholder
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full shadow-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
            />
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 flex items-center justify-center gap-3">
            <Anchor className="inline-block h-8 w-8 md:h-10 md:w-10 text-teal-600" />{" "}
            Jelajahi Ikan Air Laut
          </h1>
          <p className="text-slate-500 mt-2">
            Temukan kekayaan fauna air laut Indonesia.
          </p>
        </div>

        <RecipeGrid
          recipes={currentItems}
          onSelectRecipe={onSelectRecipe}
          isFavoritePage={false}
          // Hapus props favorit
        />

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        )}
      </main>
    </div>
  );
}

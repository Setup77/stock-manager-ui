import { Link } from "react-router-dom";

export default function Home() {
  // Fausses données de statistiques en attendant la connexion complète avec l'API
  const stats = {
    totalProducts: 13,
    totalCategories: 5,
    lowStockAlerts: 2,
    outOfStock: 1,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Section Héro / Bienvenue */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-800/50 rounded-2xl p-8 md:p-12 border border-slate-700/50 mb-12 shadow-xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          Gestion de Stock <span className="text-teal-400">Entreprise</span>
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
          Bienvenue sur votre application de suivi de stock en temps réel.
          Suivez vos références, administrez vos catégories et contrôlez les
          niveaux de rupture en toute simplicité.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/dashboard"
            className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold transition shadow-lg shadow-teal-500/10 cursor-pointer"
          >
            Accéder au Dashboard
          </Link>
          <Link
            to="/login"
            className="px-6 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-medium transition border border-slate-600 cursor-pointer"
          >
            Espace Connexion
          </Link>
        </div>
      </div>

      {/* Grille des Cartes Statistiques (KPIs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Carte 1 : Total Produits */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
          <div className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
            Total Références
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-white">
              {stats.totalProducts}
            </span>
            <span className="text-sm text-slate-400">articles</span>
          </div>
        </div>

        {/* Carte 2 : Total Catégories */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
          <div className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
            Catégories Actives
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-teal-400">
              {stats.totalCategories}
            </span>
            <span className="text-sm text-slate-400">secteurs</span>
          </div>
        </div>

        {/* Carte 3 : Stock Faible */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
          <div className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
            Stock Critique (&lt; 10)
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-amber-400">
              {stats.lowStockAlerts}
            </span>
            <span className="text-sm text-amber-400/80 font-medium">
              à réapprovisionner
            </span>
          </div>
        </div>

        {/* Carte 4 : Rupture de Stock */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
          <div className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
            Ruptures Totales
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-red-400">
              {stats.outOfStock}
            </span>
            <span className="text-sm text-red-400/80 font-medium">épuisé</span>
          </div>
        </div>
      </div>
    </div>
  );
}

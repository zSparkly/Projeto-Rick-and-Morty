import { NavLink, Outlet } from "react-router-dom";
import { useFavoritos } from "../context/FavoritosContext";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
    isActive
      ? "bg-cyan-500/20 text-cyan-300"
      : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`;

export function Layout() {
  const { favoritosCount } = useFavoritos();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
              Rick and Morty API
            </p>
            <h1 className="text-2xl font-semibold">Multiverso Explorer</h1>
          </div>

          <nav className="flex flex-wrap gap-2">
            <NavLink to="/" end className={navLinkClass}>
              Personagens
            </NavLink>
            <NavLink to="/episodios" className={navLinkClass}>
              Episódios
            </NavLink>
            <NavLink to="/localizacoes" className={navLinkClass}>
              Localizações
            </NavLink>
            <NavLink to="/favoritos" className={navLinkClass}>
              Favoritos ({favoritosCount})
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}

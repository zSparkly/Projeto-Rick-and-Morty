import { useEffect, useState } from "react";
import { EpisodeCard } from "../components/EpisodeCard";
import { Pagination } from "../components/Pagination";
import {
  fetchAllEpisodes,
  fetchEpisodes,
  type Episode,
} from "../services/rickAndMortyApi";

const ITEMS_PER_PAGE = 20;

const SEASON_OPTIONS = [
  { value: "all", label: "Todas" },
  { value: "1", label: "Temporada 1" },
  { value: "2", label: "Temporada 2" },
  { value: "3", label: "Temporada 3" },
  { value: "4", label: "Temporada 4" },
  { value: "5", label: "Temporada 5" },
];

function filterBySeason(episodes: Episode[], season: string) {
  if (season === "all") {
    return episodes;
  }

  const seasonCode = season.padStart(2, "0");
  return episodes.filter((episode) =>
    episode.episode.startsWith(`S${seasonCode}`),
  );
}

export function Episodios() {
  const [seasonFilter, setSeasonFilter] = useState("all");
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const loadEpisodes = async () => {
      setIsLoading(true);
      setHasError(false);

      try {
        if (seasonFilter === "all") {
          const data = await fetchEpisodes({ page: currentPage });
          setEpisodes(data.results);
          setTotalPages(data.info.pages || 1);
          return;
        }

        const allEpisodes = await fetchAllEpisodes();
        const filtered = filterBySeason(allEpisodes, seasonFilter);
        const pages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        const paginated = filtered.slice(start, start + ITEMS_PER_PAGE);

        setEpisodes(paginated);
        setTotalPages(pages);
      } catch (error) {
        console.error(error);
        setEpisodes([]);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };

    void loadEpisodes();
  }, [seasonFilter, currentPage]);

  const handleSeasonChange = (season: string) => {
    setSeasonFilter(season);
    setCurrentPage(1);
  };

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <p className="text-lg">Carregando episódios...</p>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <p className="text-lg text-red-400">
          Não foi possível carregar os episódios. Tente novamente.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-semibold">Episódios</h2>
        <p className="text-slate-300">
          Explore todos os episódios e filtre por temporada.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
        {SEASON_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => handleSeasonChange(option.value)}
            className={`rounded-lg px-4 py-2 text-sm transition-colors ${
              seasonFilter === option.value
                ? "bg-cyan-500/20 text-cyan-300"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {episodes.length > 0 ? (
        <>
          <ul className="grid gap-4 md:grid-cols-2">
            {episodes.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} />
            ))}
          </ul>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      ) : (
        <p className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-slate-300">
          Nenhum episódio encontrado para essa temporada.
        </p>
      )}
    </div>
  );
}

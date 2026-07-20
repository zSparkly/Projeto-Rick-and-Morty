import { useEffect, useState } from "react";
import { LocationCard } from "../components/LocationCard";
import { Pagination } from "../components/Pagination";
import { fetchLocations, type Location } from "../services/rickAndMortyApi";

const TYPE_OPTIONS = [
  { value: "all", label: "Todos" },
  { value: "Planet", label: "Planeta" },
  { value: "Cluster", label: "Cluster" },
  { value: "Space station", label: "Estação espacial" },
  { value: "Microverse", label: "Microverso" },
  { value: "Fantasy town", label: "Cidade fantástica" },
  { value: "Dream", label: "Sonho" },
];

export function Localizacoes() {
  const [typeFilter, setTypeFilter] = useState("all");
  const [locations, setLocations] = useState<Location[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const loadLocations = async () => {
      setIsLoading(true);
      setHasError(false);

      try {
        const data = await fetchLocations({
          type: typeFilter === "all" ? undefined : typeFilter,
          page: currentPage,
        });

        setLocations(data.results);
        setTotalPages(data.info.pages || 1);
      } catch (error) {
        console.error(error);
        setLocations([]);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };

    void loadLocations();
  }, [typeFilter, currentPage]);

  const handleTypeChange = (type: string) => {
    setTypeFilter(type);
    setCurrentPage(1);
  };

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <p className="text-lg">Carregando localizações...</p>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <p className="text-lg text-red-400">
          Não foi possível carregar as localizações. Tente novamente.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-semibold">Localizações</h2>
        <p className="text-slate-300">
          Explore os locais do multiverso e filtre por tipo.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
        {TYPE_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => handleTypeChange(option.value)}
            className={`rounded-lg px-4 py-2 text-sm transition-colors ${
              typeFilter === option.value
                ? "bg-cyan-500/20 text-cyan-300"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {locations.length > 0 ? (
        <>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => (
              <LocationCard key={location.id} location={location} />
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
          Nenhuma localização encontrada para esse tipo.
        </p>
      )}
    </div>
  );
}

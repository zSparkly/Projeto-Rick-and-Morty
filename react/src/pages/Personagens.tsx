import { useEffect, useRef, useState } from "react";
import { Button } from "../components/Button";
import { InputText } from "../components/InputText";
import { Pagination } from "../components/Pagination";
import { PersonagemCard } from "../components/PersonagemCard";
import { useFavoritos } from "../context/FavoritosContext";
import {
  fetchCharacters,
  type Character,
} from "../services/rickAndMortyApi";

type StatusFilter = "all" | "alive" | "dead" | "unknown";

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "alive", label: "Vivo" },
  { value: "dead", label: "Morto" },
  { value: "unknown", label: "Desconhecido" },
];

export function Personagens() {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { isFavorito, toggleFavorito } = useFavoritos();

  const [searchValue, setSearchValue] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [characters, setCharacters] = useState<Character[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  useEffect(() => {
    const loadCharacters = async () => {
      setIsLoading(true);
      setHasError(false);

      try {
        const data = await fetchCharacters({
          name: appliedSearch || undefined,
          status: statusFilter === "all" ? undefined : statusFilter,
          page: currentPage,
        });

        setCharacters(data.results);
        setTotalPages(data.info.pages || 1);
      } catch (error) {
        console.error(error);
        setCharacters([]);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };

    void loadCharacters();
  }, [appliedSearch, statusFilter, currentPage]);

  const handleSearch = () => {
    setAppliedSearch(searchValue.trim());
    setCurrentPage(1);
  };

  const handleStatusChange = (status: StatusFilter) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <p className="text-lg">Carregando personagens...</p>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <p className="text-lg text-red-400">
          Não foi possível carregar os personagens. Tente novamente.
        </p>
        <Button
          buttonLabel="Tentar novamente"
          handleClick={() => setCurrentPage(1)}
          variant="sucesso"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-semibold">Personagens</h2>
        <p className="text-slate-300">
          Busque por nome, filtre por status e favorite seus personagens.
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <InputText
            ref={searchInputRef}
            onChangeValue={setSearchValue}
            value={searchValue}
            placeholder="Buscar personagem por nome"
          />
          <Button
            handleClick={handleSearch}
            buttonLabel="Pesquisar"
            variant="sucesso"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {STATUS_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleStatusChange(option.value)}
              className={`rounded-lg px-4 py-2 text-sm transition-colors ${
                statusFilter === option.value
                  ? "bg-cyan-500/20 text-cyan-300"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {characters.length > 0 ? (
        <>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {characters.map((character) => (
              <PersonagemCard
                key={character.id}
                character={character}
                isFavorite={isFavorito(character.id)}
                onToggleFavorite={toggleFavorito}
              />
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
          Nenhum personagem encontrado para essa busca.
        </p>
      )}
    </div>
  );
}

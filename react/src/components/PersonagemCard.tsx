import type { Character } from "../services/rickAndMortyApi";

type PersonagemCardProps = {
  character: Character;
  isFavorite: boolean;
  onToggleFavorite: (character: Character) => void;
};

function getStatusColor(status: string) {
  if (status === "Alive") {
    return "bg-green-500";
  }

  if (status === "Dead") {
    return "bg-red-500";
  }

  return "bg-gray-500";
}

export function PersonagemCard({
  character,
  isFavorite,
  onToggleFavorite,
}: PersonagemCardProps) {
  return (
    <li className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
      <img
        src={character.image}
        alt={character.name}
        className="h-56 w-full object-cover"
      />
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-xl font-semibold">{character.name}</h2>
          <button
            type="button"
            onClick={() => onToggleFavorite(character)}
            className={`rounded-full px-3 py-1 text-sm transition-colors ${
              isFavorite
                ? "bg-yellow-500/20 text-yellow-300"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
            aria-label={
              isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"
            }
          >
            {isFavorite ? "★ Favorito" : "☆ Favoritar"}
          </button>
        </div>

        <p className="text-sm text-slate-300">Espécie: {character.species}</p>

        <div className="flex items-center gap-2 text-sm text-slate-300">
          <span
            className={`h-3 w-3 rounded-full ${getStatusColor(character.status)}`}
            aria-hidden="true"
          />
          <span>Status: {character.status}</span>
        </div>
      </div>
    </li>
  );
}

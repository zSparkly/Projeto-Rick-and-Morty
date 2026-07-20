import type { Episode } from "../services/rickAndMortyApi";

type EpisodeCardProps = {
  episode: Episode;
};

export function EpisodeCard({ episode }: EpisodeCardProps) {
  return (
    <li className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
      <div className="flex flex-col gap-2">
        <span className="w-fit rounded-full bg-cyan-500/20 px-3 py-1 text-sm font-medium text-cyan-300">
          {episode.episode}
        </span>
        <h2 className="text-xl font-semibold">{episode.name}</h2>
        <p className="text-sm text-slate-300">
          Data de exibição: {episode.air_date}
        </p>
        <p className="text-sm text-slate-300">
          Personagens: {episode.characters.length}
        </p>
      </div>
    </li>
  );
}

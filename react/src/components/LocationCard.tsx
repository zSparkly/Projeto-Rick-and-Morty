import type { Location } from "../services/rickAndMortyApi";

type LocationCardProps = {
  location: Location;
};

export function LocationCard({ location }: LocationCardProps) {
  return (
    <li className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold">{location.name}</h2>
        <p className="text-sm text-slate-300">Tipo: {location.type}</p>
        <p className="text-sm text-slate-300">Dimensão: {location.dimension}</p>
      </div>
    </li>
  );
}

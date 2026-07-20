import { PersonagemCard } from "../components/PersonagemCard";
import { useFavoritos } from "../context/FavoritosContext";

export function Favoritos() {
  const { favoritos, isFavorito, removerFavorito } = useFavoritos();

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="w-fit rounded-full bg-yellow-400/10 px-3 py-1 text-sm font-medium text-yellow-300">
          Coleção pessoal
        </span>
        <h2 className="text-3xl font-semibold">Favoritos</h2>
        <p className="text-slate-300">
          Seus personagens salvos ({favoritos.length}).
        </p>
      </div>

      {favoritos.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {favoritos.map((personagem) => (
            <PersonagemCard
              key={personagem.id}
              character={personagem}
              isFavorite={isFavorito(personagem.id)}
              onToggleFavorite={() => removerFavorito(personagem.id)}
            />
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/70 px-6 py-14 text-center">
          <p className="text-xl font-medium">Você ainda não tem favoritos.</p>
          <p className="mt-2 text-slate-400">
            Volte para Personagens e use o botão de estrela em um card.
          </p>
        </div>
      )}
    </section>
  );
}

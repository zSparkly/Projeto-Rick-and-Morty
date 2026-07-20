import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Character } from "../services/rickAndMortyApi";

type FavoritosContextType = {
  favoritos: Character[];
  favoritosCount: number;
  isFavorito: (id: number) => boolean;
  toggleFavorito: (character: Character) => void;
  removerFavorito: (id: number) => void;
  favorites: Character[];
  favoritesCount: number;
  isFavorite: (id: number) => boolean;
  toggleFavorite: (character: Character) => void;
  removeFavorite: (id: number) => void;
};

const FavoritosContext = createContext<FavoritosContextType | null>(null);

const STORAGE_KEY = "rick-morty-favorites";

function loadFavoritos(): Character[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Character[]) : [];
  } catch {
    return [];
  }
}

export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos] = useState<Character[]>(loadFavoritos);

  const persistFavoritos = useCallback((nextFavoritos: Character[]) => {
    setFavoritos(nextFavoritos);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextFavoritos));
  }, []);

  const isFavorito = useCallback(
    (id: number) => favoritos.some((character) => character.id === id),
    [favoritos],
  );

  const toggleFavorito = useCallback(
    (character: Character) => {
      if (isFavorito(character.id)) {
        persistFavoritos(
          favoritos.filter((item) => item.id !== character.id),
        );
        return;
      }

      persistFavoritos([...favoritos, character]);
    },
    [favoritos, isFavorito, persistFavoritos],
  );

  const removerFavorito = useCallback(
    (id: number) => {
      persistFavoritos(favoritos.filter((character) => character.id !== id));
    },
    [favoritos, persistFavoritos],
  );

  const value = useMemo(
    () => ({
      favoritos,
      favoritosCount: favoritos.length,
      isFavorito,
      toggleFavorito,
      removerFavorito,
      favorites: favoritos,
      favoritesCount: favoritos.length,
      isFavorite: isFavorito,
      toggleFavorite: toggleFavorito,
      removeFavorite: removerFavorito,
    }),
    [favoritos, isFavorito, toggleFavorito, removerFavorito],
  );

  return (
    <FavoritosContext.Provider value={value}>
      {children}
    </FavoritosContext.Provider>
  );
}

// O hook é exportado junto ao provedor para simplificar o consumo do contexto.
// eslint-disable-next-line react-refresh/only-export-components
export function useFavoritos() {
  const context = useContext(FavoritosContext);

  if (!context) {
    throw new Error("useFavoritos deve ser usado dentro de FavoritosProvider");
  }

  return context;
}

"use client";

import { createContext, useContext, useState } from "react";
import { Album } from "@/types";

type MusicContextType = {
  favoritos: Album[];
  addFavorito: (album: Album) => void;
  removeFavorito: (id: number) => void;
};

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [favoritos, setFavoritos] = useState<Album[]>([]);

  const addFavorito = (album: Album) => {
    setFavoritos((prev) => {
      if (prev.find((a) => a.collectionId === album.collectionId)) return prev;
      return [...prev, album];
    });
  };

  const removeFavorito = (id: number) => {
    setFavoritos((prev) => prev.filter((a) => a.collectionId !== id));
  };

  return (
    <MusicContext.Provider value={{ favoritos, addFavorito, removeFavorito }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) throw new Error("useMusic debe usarse dentro de MusicProvider");
  return context;
}
'use client';
import { useMusic } from "@/context/MusicContext";
import { Album } from "@/types";

export default function FavoritosPage() {
  const { favoritos, removeFavorito } = useMusic();

  return (
    <div className="main album-detail">
      <h2>Favoritos</h2>
      {favoritos.length === 0 && <p>No hay favoritos todavía.</p>}
      {favoritos.map((album: Album) => (
        <div key={album.collectionId} className="album-card">
          <h3>{album.collectionName}</h3>
          <p>{album.artistName}</p>
          <img src={album.artworkUrl100} alt={album.collectionName} /><br></br>
          <button className="button" onClick={() => removeFavorito(album.collectionId)}>❌</button>
        </div>
      ))}
    </div>
  );
}
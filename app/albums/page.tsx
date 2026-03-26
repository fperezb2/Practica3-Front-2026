'use client';

import { getAlbumsByArtist } from "@/lib/api/getAlbums";
import { useState, useEffect } from "react";
import { useMusic } from "@/context/MusicContext";
import Link from "next/link";
import { Album } from "@/types";

export default function AlbumsPage() {
  const [term, setTerm] = useState("");
  const [limit, setLimit] = useState(20);
  const [albums, setAlbums] = useState<Album[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { addFavorito } = useMusic();

  /* const handleSearch = async () => {
     const data = await getAlbumsByArtist(term);
     setAlbums(data.results);
   };*/

  useEffect(() => {
    if (!term) return;

    const fetchAlbums = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getAlbumsByArtist(term, limit);
        setAlbums(data.results);
      } catch (err) {
        console.error(err);
        setError("Error al buscar álbums");
        setAlbums([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAlbums();
  }, [term, limit]);

  return (
    <div className="main">
      <h1>Buscar Álbums</h1>

      <input
        className="search-input"
        value={term}
        onChange={(e) => {
          setTerm(e.target.value);
          setLimit(20);
        }}
        placeholder="Nombre del artista"
      />

      {/*<button onClick={handleSearch}>Buscar</button>*/}

      {loading && <p>Cargando álbums...</p>}
      {error && <p>{error}</p>}

      <div className="albums-container">
        {!loading && !error && albums.length > 0 &&
          albums.map((album) => (
            <div className="album-card" key={album.collectionId}>
              <img src={album.artworkUrl100} alt={album.collectionName} />
              <h3>{album.collectionName}</h3>
              <p>{album.artistName}</p>
              <Link href={`/albums/${album.collectionId}`} className="button">
                Ver detalle
              </Link>
              <br></br>
              <button
                className="button"
                onClick={() => addFavorito(album)}
              >
                ❤️
              </button>
            </div>
          ))}
      </div>

      {!loading && !error && albums.length >= limit && (
        <button className="button load-more" onClick={() => setLimit(prev => prev + 20)}>
          Cargar más
        </button>
      )}
    </div>

  );
}
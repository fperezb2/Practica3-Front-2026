'use client';

import { getAlbumById } from "@/lib/api/getAlbums";
import { AlbumDetail } from "@/types";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";


export default function AlbumPage() {
  const params = useParams();
  const [album, setAlbum] = useState<AlbumDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!params.id) return;

    const fetchAlbum = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getAlbumById(params.id);
        const albumData = data.results[0];
        if (!albumData) {
          setError("Álbum no encontrado");
          setAlbum(null);
        } else {
          setAlbum(albumData);
        }
      } catch (err) {
        console.error(err);
        setError("Error al cargar el álbum");
        setAlbum(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAlbum();
  }, [params.id]);

  return (
    <div className="main album-detail">
      {loading && <p>Cargando álbum...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && album && (
        <div className="album-card">
          <img src={album.artworkUrl100} alt={album.collectionName} />
          <h1>{album.collectionName}</h1>
          <h2>{album.artistName}</h2>
          <p>Género: {album.primaryGenreName}</p>
        </div>
      )}
    </div>
  );
}
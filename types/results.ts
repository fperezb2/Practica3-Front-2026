// Tipo principal de álbum
export type Album = {
  wrapperType: string;
  collectionType: string;

  artistId: number;
  collectionId: number;

  artistName: string;
  collectionName: string;
  collectionCensoredName: string;

  artistViewUrl: string;
  collectionViewUrl: string;

  artworkUrl60: string;
  artworkUrl100: string;

  collectionPrice: number;
  collectionExplicitness: string;

  trackCount: number;

  copyright: string;

  country: string;
  currency: string;

  releaseDate: string;

  primaryGenreName: string;

  amgArtistId?: number;
};

// Para recoger todos los álbumes
export type AlbumsResponse = {
  resultCount: number;
  results: Album[];
};

// Tipo para un álbum detallado
export type AlbumDetail = {
  collectionId: number;
  collectionName: string;
  artistName: string;
  artworkUrl100: string;
  releaseDate: string;
  primaryGenreName: string;
};
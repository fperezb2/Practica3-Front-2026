import { AlbumsResponse } from "@/types";
import { api } from "./axios"


export const getAlbumsByArtist = async (term: string, limit: number) => {
  const response = await api.get<AlbumsResponse>(`/search?term=${term}&entity=album&limit=${limit}`);
  return response.data;
};

export const getAlbumById = async (id: string) => {
  const response = await api.get<AlbumsResponse>(`/lookup?id=${id}&entity=album`);
  return response.data;
};
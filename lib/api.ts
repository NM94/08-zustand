import axios from "axios";
import type { Note, NewNote } from "../types/note";

const TOKEN = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

const axiosInstance = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },
});

export interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
  tag?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export interface CreateNoteResponse {
  note: Note;
}

export interface DeleteNoteResponse {
  note: Note;
}

export const fetchNotes = async (
  params: FetchNotesParams,
): Promise<FetchNotesResponse> => {
  const { tag, ...otherParams } = params;

  const response = await axiosInstance.get<FetchNotesResponse>("/notes", {
    params: {
      ...otherParams,
      ...(tag && tag !== "all" ? { tag } : {}),
    },
  });

  return response.data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const response = await axiosInstance.get<Note>(`/notes/${id}`);

  return response.data;
};

export const createNote = async (
  data: NewNote,
): Promise<CreateNoteResponse> => {
  const response = await axiosInstance.post<CreateNoteResponse>("/notes", data);

  return response.data;
};

export const deleteNote = async (id: string): Promise<DeleteNoteResponse> => {
  const response = await axiosInstance.delete<DeleteNoteResponse>(
    `/notes/${id}`,
  );

  return response.data;
};

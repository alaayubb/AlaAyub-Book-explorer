import { create } from 'zustand';

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  year: string;
  cover: string;
  description?: string;
}

interface BookStore {
  toReadList: Book[];
  addBook: (book: Book) => void;
  removeBook: (id: number) => void;
}

export const useBookStore = create<BookStore>((set) => ({
  toReadList: [],
  addBook: (book: Book) =>
    set((state) => ({
      toReadList: [...state.toReadList, book],
    })),
  removeBook: (id: number) =>
    set((state) => ({
      toReadList: state.toReadList.filter((b: Book) => b.id !== id),
    })),
}));



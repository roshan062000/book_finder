import { Book } from "./types";

const STORAGE_KEY = "readingList";

export function getReadingList(): Book[] {
    const list = localStorage.getItem(STORAGE_KEY);
    return list ? JSON.parse(list) : [];
}

export function saveReadingList(list: Book[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

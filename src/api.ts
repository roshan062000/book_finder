import { Book } from "./types";

export async function searchBooks(query: string): Promise<Book[]> {
    const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
    );
    const data = await response.json();

    return data.items.map((item: any) => ({
        id: item.id,
        title: item.volumeInfo.title,
        authors: item.volumeInfo.authors || ["Unknown"],
        thumbnail: item.volumeInfo.imageLinks?.thumbnail || "",
        description: item.volumeInfo.description || "No description",
        isRead: false,
    }));
}

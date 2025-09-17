import { searchBooks } from "./api";
import { getReadingList, saveReadingList } from "./storage";
import { Book } from "./types";

const searchForm = document.querySelector<HTMLFormElement>("#search-form")!;
const searchInput = document.querySelector<HTMLInputElement>("#search")!;
const resultsDiv = document.querySelector<HTMLDivElement>("#results")!;
const readingListDiv = document.querySelector<HTMLDivElement>("#reading-list")!;

let readingList: Book[] = getReadingList();

function renderReadingList() {
    readingListDiv.innerHTML = "";
    readingList.forEach((book) => {
        const div = document.createElement("div");
        div.innerHTML = `
      <h3>${book.title}</h3>
      <p>${book.authors.join(", ")}</p>
      <button data-id="${book.id}" class="remove">Remove</button>
      <button data-id="${book.id}" class="toggle">${book.isRead ? "Mark Unread" : "Mark Read"}</button>
    `;
        readingListDiv.appendChild(div);
    });
}

searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = searchInput.value;
    const books = await searchBooks(query);

    resultsDiv.innerHTML = "";
    books.forEach((book) => {
        const div = document.createElement("div");
        div.innerHTML = `
      <img src="${book.thumbnail}" alt="${book.title}" />
      <h3>${book.title}</h3>
      <p>${book.authors.join(", ")}</p>
      <button data-id="${book.id}" class="add">Add</button>
    `;
        resultsDiv.appendChild(div);

        div.querySelector(".add")?.addEventListener("click", () => {
            if (!readingList.some((b) => b.id === book.id)) {
                readingList.push(book);
                saveReadingList(readingList);
                renderReadingList();
            }
        });
    });
});

readingListDiv.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const id = target.getAttribute("data-id");
    if (!id) return;

    if (target.classList.contains("remove")) {
        readingList = readingList.filter((b) => b.id !== id);
    } else if (target.classList.contains("toggle")) {
        const book = readingList.find((b) => b.id === id);
        if (book) book.isRead = !book.isRead;
    }
    saveReadingList(readingList);
    renderReadingList();
});

renderReadingList();

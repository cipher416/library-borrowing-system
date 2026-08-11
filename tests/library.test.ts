import { beforeEach, describe, expect, it } from "vitest";
import { Book, Library, Member } from "../src/models.js";

describe("Library", () => {
  let library: Library;
  let member: Member;
  let book: Book;

  beforeEach(() => {
    library = new Library();
    book = new Book("book-1", "clean code", "uncle bob");
    member = new Member("member-1", "john");
    library.addBook(book);
    library.addMember(member);
  });

  it("allows a member to borrow a book", () => {
    library.borrowBook("book-1", "member-1");

    expect(book.isAvailable).toBe(false);
    expect(member.borrowedBookIds).toEqual(["book-1"]);
  });

  it("allows a member to return a book", () => {
    library.borrowBook("book-1", "member-1");
    library.returnBook("book-1", "member-1");

    expect(book.isAvailable).toBe(true);
    expect(member.borrowedBookIds).toEqual([]);
  });

  it("allows us to search a book via author name or title", () => {
    library.addBook(new Book("book-2", "refactoring ui", "adam wathan"));

    expect(library.searchBooks("clean").map((book) => book.bookId)).toEqual([
      "book-1",
    ]);
    expect(
      library.searchBooks("refactoring").map((book) => book.bookId),
    ).toEqual(["book-2"]);
  });
});

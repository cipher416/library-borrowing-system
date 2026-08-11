class Book {
  private available = true;

  constructor(
    public readonly bookId: string,
    public readonly title: string,
    public readonly author: string,
  ) {}

  get isAvailable() {
    return this.available;
  }

  checkIn() {
    this.available = true;
  }
  checkOut() {
    if (!this.available) {
      throw new Error("already checked out");
    }
    this.available = false;
  }
}

class Member {
  private readonly heldBookIds = new Set<string>();

  constructor(
    public readonly memberId: string,
    private readonly name: string,
  ) {}

  get borrowedBookIds() {
    return [...this.heldBookIds];
  }

  borrow(bookId: string) {
    this.heldBookIds.add(bookId);
  }

  returnBook(bookId: string) {
    this.heldBookIds.delete(bookId);
  }
}

class Library {
  private readonly books = new Map<string, Book>();
  private readonly members = new Map<string, Member>();

  addBook(book: Book) {
    this.books.set(book.bookId, book);
  }

  addMember(member: Member) {
    this.members.set(member.memberId, member);
  }

  private findBook(bookId: string) {
    const book = this.books.get(bookId);
    if (!book) {
      throw new Error("Book not found");
    }
    return book;
  }
  private findMember(memberId: string) {
    const member = this.members.get(memberId);
    if (!member) {
      throw new Error("Member not found");
    }
    return member;
  }

  borrowBook(bookId: string, memberId: string) {
    const book = this.findBook(bookId);
    const member = this.findMember(memberId);

    book.checkOut();
    member.borrow(bookId);
  }

  returnBook(bookId: string, memberId: string) {
    const book = this.findBook(bookId);
    const member = this.findMember(memberId);

    book.checkIn();
    member.returnBook(bookId);
  }

  searchBooks(query: string) {
    const sanitizedQuery = query.trim().toLowerCase();

    return this.books
      .values()
      .filter(
        (book) =>
          book.title.toLowerCase().includes(sanitizedQuery) ||
          book.author.toLowerCase().includes(sanitizedQuery),
      )
      .toArray();
  }
}

export { Book, Library, Member };

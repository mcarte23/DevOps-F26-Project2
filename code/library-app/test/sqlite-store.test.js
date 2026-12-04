var { openDatabase, createLibraryStore } = require("../db/sqlite-store");

var wayOfKings = {
  title: "The Way of Kings",
  author: "Brandon Sanderson",
  coverUrl: "url",
  firstPublishYear: "2010",
  pageCount: "1007",
};

var newLibrary = async () => createLibraryStore(await openDatabase(":memory:"));

test("new library is empty", async () => {
  var library = await newLibrary();
  var books = await library.listBooks();
  expect(books.length).toBe(0);
});

test("added book is listed", async () => {
  var library = await newLibrary();
  await library.addBook(wayOfKings);
  var books = await library.listBooks();
  expect(books[0].title).toBe("The Way of Kings");
});

test("same book added twice is listed once", async () => {
  var library = await newLibrary();
  await library.addBook(wayOfKings);
  await library.addBook(wayOfKings);
  var books = await library.listBooks();
  expect(books.length).toBe(1);
});

test("book with missing field unsuccessful add", async () => {
  var library = await newLibrary();
  await expect(
    library.addBook({ title: "The Way of Kings", author: "Brandon Sanderson" }),
  ).rejects.toThrow("NOT NULL");
});

test("updated book saves rating", async () => {
  var library = await newLibrary();
  await library.addBook(wayOfKings);
  var [book] = await library.listBooks();
  await library.updateBook(book.id, wayOfKings, {
    rating: 4.5,
    review: "Great book.",
  });
  var [updated] = await library.listBooks();
  expect(updated.rating).toBe(4.5);
});

test("updated book saves review", async () => {
  var library = await newLibrary();
  await library.addBook(wayOfKings);
  var [book] = await library.listBooks();
  await library.updateBook(book.id, wayOfKings, {
    rating: 4.5,
    review: "Great book.",
  });
  var [updated] = await library.listBooks();
  expect(updated.review).toBe("Great book.");
});

test("rating above five unsuccessful update", async () => {
  var library = await newLibrary();
  await library.addBook(wayOfKings);
  var [book] = await library.listBooks();
  await expect(
    library.updateBook(book.id, wayOfKings, { rating: 6, review: null }),
  ).rejects.toThrow("CHECK");
});

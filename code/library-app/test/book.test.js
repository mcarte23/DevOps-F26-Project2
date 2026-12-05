var { createBook, missingFields } = require("../model/book");

test("valid book", () => {
  var book = createBook({
    title: "The Way of Kings",
    author: "Brandon Sanderson",
    coverUrl: "url",
    firstPublishYear: "2010",
    pageCount: "1007",
  });
  expect(book).toEqual({
    title: "The Way of Kings",
    author: "Brandon Sanderson",
    coverUrl: "url",
    firstPublishYear: "2010",
    pageCount: "1007",
  });
});

test("extra fields are dropped", () => {
  var book = createBook({
    title: "The Way of Kings",
    author: "Brandon Sanderson",
    coverUrl: "url",
    firstPublishYear: "2010",
    pageCount: "1007",
    isbn: "123",
  });
  expect(book.isbn).toBe(undefined);
});

test("null title unsuccessful book", () => {
  expect(() =>
    createBook({
      title: null,
      author: "Brandon Sanderson",
      coverUrl: "url",
      firstPublishYear: "2010",
      pageCount: "1007",
    }),
  ).toThrow(TypeError);
});

test("null author unsuccessful book", () => {
  expect(() =>
    createBook({
      title: "The Way of Kings",
      author: null,
      coverUrl: "url",
      firstPublishYear: "2010",
      pageCount: "1007",
    }),
  ).toThrow(TypeError);
});

test("null cover url unsuccessful book", () => {
  expect(() =>
    createBook({
      title: "The Way of Kings",
      author: "Brandon Sanderson",
      coverUrl: null,
      firstPublishYear: "2010",
      pageCount: "1007",
    }),
  ).toThrow(TypeError);
});

test("null publish year unsuccessful book", () => {
  expect(() =>
    createBook({
      title: "The Way of Kings",
      author: "Brandon Sanderson",
      coverUrl: "url",
      firstPublishYear: null,
      pageCount: "1007",
    }),
  ).toThrow(TypeError);
});

test("null page count unsuccessful book", () => {
  expect(() =>
    createBook({
      title: "The Way of Kings",
      author: "Brandon Sanderson",
      coverUrl: "url",
      firstPublishYear: "2010",
      pageCount: null,
    }),
  ).toThrow(TypeError);
});

test("missing field unsuccessful book", () => {
  expect(() =>
    createBook({
      title: "The Way of Kings",
      author: "Brandon Sanderson",
      coverUrl: "url",
      firstPublishYear: "2010",
    }),
  ).toThrow(TypeError);
});

test("missing fields are listed", () => {
  expect(missingFields({ title: "The Way of Kings", author: null })).toEqual([
    "author",
    "coverUrl",
    "firstPublishYear",
    "pageCount",
  ]);
});

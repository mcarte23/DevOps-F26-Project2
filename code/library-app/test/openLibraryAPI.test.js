var { searchBooks, PLACEHOLDER_COVER_URL } = require("../model/openLibraryAPI");

var search = searchBooks(globalThis.fetch);

test("known book returns result", async () => {
  var result = await search("crime and punishment");
  expect(result.length > 0).toBe(true);
  expect(result.length <= 10).toBe(true);
}, 30000);

test("every book", async () => {
  var result = await search("dostoevsky");
  expect(result.length > 0).toBe(true);
  for (var book of result) {
    expect(book.title.length > 0).toBe(true);
    expect(book.author.length > 0).toBe(true);
    expect(book.firstPublishYear).not.toBe(null);
    expect(book.pageCount).not.toBe(null);
    expect(
      book.coverUrl === PLACEHOLDER_COVER_URL || book.coverUrl.endsWith(".jpg"),
    ).toBe(true);
  }
}, 30000);

test("empty query", async () => {
  await expect(search("")).rejects.toThrow(RangeError);
});

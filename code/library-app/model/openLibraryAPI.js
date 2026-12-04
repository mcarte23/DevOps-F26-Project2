const { createBook } = require("./book");

const SEARCH_URL = "https://openlibrary.org/search.json";
const COVER_URL = "https://covers.openlibrary.org/b/olid/";
const PLACEHOLDER_COVER_URL =
  "https://placehold.co/100x160.png?text=Placeholder";
const SEARCH_FIELDS =
  "key,title,author_name,cover_edition_key,first_publish_year,number_of_pages_median,subject";
const SEARCH_LIMIT = 10;

const asText = (value) => String(value ?? "");

const firstAuthor = (authors) =>
  Array.isArray(authors) && authors.length > 0 ? String(authors[0]) : "Unknown";

const coverUrlFor = (coverId) =>
  coverId ? `${COVER_URL}${coverId}-L.jpg` : PLACEHOLDER_COVER_URL;

const buildSearchUrl = (query) =>
  `${SEARCH_URL}?${new URLSearchParams({ q: query, fields: SEARCH_FIELDS, limit: String(SEARCH_LIMIT) })}`;

const parseBook = (book) =>
  createBook({
    title: String(book.title),
    author: firstAuthor(book.author_name),
    coverUrl: coverUrlFor(asText(book.cover_edition_key)),
    firstPublishYear: asText(book.first_publish_year),
    pageCount: asText(book.number_of_pages_median),
  });

const parseBooks = (body) => body.docs.map(parseBook);

const requireOk = (response) => {
  if (!response.ok) {
    throw new Error(
      `Open Library search failed with status ${response.status}`,
    );
  }
  return response;
};

const searchBooks = (fetchFn) => async (query) => {
  if (!query) {
    throw new RangeError("query must not be empty");
  }
  const response = requireOk(await fetchFn(buildSearchUrl(query)));
  return parseBooks(await response.json());
};

module.exports = {
  PLACEHOLDER_COVER_URL,
  asText,
  buildSearchUrl,
  coverUrlFor,
  firstAuthor,
  parseBook,
  parseBooks,
  searchBooks,
};

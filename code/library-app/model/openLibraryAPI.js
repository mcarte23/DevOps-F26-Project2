const { createBook } = require("./book");
/**
 * Openlibrary search endpoint
 */
const SEARCH_URL = "https://openlibrary.org/search.json";
/**
 * Base URL for cover images
 */
const COVER_URL = "https://covers.openlibrary.org/b/olid/";
/**
 * Image shown when a book has no cover
 */
const PLACEHOLDER_COVER_URL =
  "https://placehold.co/100x160.png?text=Placeholder";
/** The results fields requested from openlibrary */
  const SEARCH_FIELDS =
  "key,title,author_name,cover_edition_key,first_publish_year,number_of_pages_median,subject";
/** the most results returned by one search */
const SEARCH_LIMIT = 10;
/**
 * converts value to text
 * @param {*} value 
 * @returns string
 */
const asText = (value) => String(value ?? "");
/** Gets first author from authors array */
const firstAuthor = (authors) =>
  Array.isArray(authors) && authors.length > 0 ? String(authors[0]) : "Unknown";
/** Builds cover image URL */
const coverUrlFor = (coverId) =>
  coverId ? `${COVER_URL}${coverId}-L.jpg` : PLACEHOLDER_COVER_URL;
/** Builds search URL */
const buildSearchUrl = (query) =>
  `${SEARCH_URL}?${new URLSearchParams({ q: query, fields: SEARCH_FIELDS, limit: String(SEARCH_LIMIT) })}`;
/** Converts openlibrary search result into a book
 * @param {object} book one entry from the response
 * @returns {object} the book 
 */
const parseBook = (book) =>
  createBook({
    title: String(book.title),
    author: firstAuthor(book.author_name),
    coverUrl: coverUrlFor(asText(book.cover_edition_key)),
    firstPublishYear: asText(book.first_publish_year),
    pageCount: asText(book.number_of_pages_median),
  });
/** Converts search response into books */
const parseBooks = (body) => body.docs.map(parseBook);
/**
 * Check that an HTTP response succeeded
 * @param {*} response 
 * @returns 
 */
const requireOk = (response) => {
  if (!response.ok) {
    throw new Error(
      `Open Library search failed with status ${response.status}`,
    );
  }
  return response;
};
/**
 * Builds a search function that use the given fetch
 * 
 * @param {*} fetchFn 
 * @returns a search function returning at most 10 books
 */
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

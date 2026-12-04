const BOOK_FIELDS = [
  "title",
  "author",
  "coverUrl",
  "firstPublishYear",
  "pageCount",
];

const isMissing = (field) => field === null || field === undefined;

const missingFields = (fields) =>
  BOOK_FIELDS.filter((fieldName) => isMissing(fields[fieldName]));

const createBook = (fields) => {
  const missing = missingFields(fields);
  if (missing.length > 0) {
    throw new TypeError(`${missing.join(", ")} must not be null`);
  }
  const { title, author, coverUrl, firstPublishYear, pageCount } = fields;

  return { title, author, coverUrl, firstPublishYear, pageCount };
};

module.exports = { BOOK_FIELDS, createBook, missingFields };

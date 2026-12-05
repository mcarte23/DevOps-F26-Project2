/** Fiels every book must have */
const BOOK_FIELDS = [
  "title",
  "author",
  "coverUrl",
  "firstPublishYear",
  "pageCount",
];
/**
 * Checks whether a field value is missing
 * @param {*} field the value to check
 * @returns true if value is missing 
 */
const isMissing = (field) => field === null || field === undefined;
/**
 * Lists the required book fields that are missing
 * @param {*} fields 
 * @returns the namse of the missing fields
 */
const missingFields = (fields) =>
  BOOK_FIELDS.filter((fieldName) => isMissing(fields[fieldName]));
/** Creates a book from the given fields
 */
const createBook = (fields) => {
  const missing = missingFields(fields);
  if (missing.length > 0) {
    throw new TypeError(`${missing.join(", ")} must not be null`);
  }
  const { title, author, coverUrl, firstPublishYear, pageCount } = fields;

  return { title, author, coverUrl, firstPublishYear, pageCount };
};

module.exports = { BOOK_FIELDS, createBook, missingFields };

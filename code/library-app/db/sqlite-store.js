const sqlite3 = require("sqlite3");
/**
 * Creates the BOOKS table
 */
const CREATE_BOOKS_TABLE = `
	CREATE TABLE IF NOT EXISTS BOOKS (
		Id INTEGER PRIMARY KEY AUTOINCREMENT,
		Title TEXT NOT NULL,
		Author TEXT NOT NULL,
		CoverUrl TEXT NOT NULL,
		FirstPublishYear TEXT NOT NULL,
		PageCount TEXT NOT NULL,
        Rating REAL CHECK (Rating BETWEEN 1 AND 5),
        Review TEXT,
		UNIQUE (Title, Author)
	)`;
/**
 * Adds a book if it is not already in the table
 */
const INSERT_BOOK = `
    INSERT INTO BOOKS (Title, Author, CoverUrl, FirstPublishYear, PageCount)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT (Title, Author) DO NOTHING`;
/**
 * Lists every saved book
 */
const SELECT_BOOKS = `
    SELECT Id, Title, Author, CoverUrl, FirstPublishYear, PageCount, Rating, Review	FROM BOOKS
	ORDER BY Id DESC`;
/**
 * Replaces a saved book's details
 */
const UPDATE_BOOK = `
    UPDATE BOOKS
    SET Title = ?, Author = ?, CoverUrl = ?, FirstPublishYear = ?, PageCount = ?, Rating = ?, Review = ?
    WHERE Id = ?`;
/**
 * 
 * @param {Function} startCall starts the call
 * @returns Promise that resolves with the result or errors out
 */
const promiseFromCallback = (startCall) =>
  new Promise((resolve, reject) => {
    startCall((err, result) => {
      if (err) {
        reject(err);
      } else {
        resolve(result);
      }
    });
  });
/**
 * Runs a query that returns no rows
 */
const runQuery = (db, sql, params = []) =>
  promiseFromCallback((done) => db.run(sql, params, done));
/**
 * Runs a query that returns every row
 * @param db the database
 * @param {string} sql sql query
 * @returns 
 */
const getAllRows = (db, sql) =>
  promiseFromCallback((done) => db.all(sql, done));
/**
 * Closes the database
 * @param {} db the database
 * @returns promise
 */
const closeDatabase = (db) => promiseFromCallback((done) => db.close(done));
/**
 * Opens a databse file, creates one if it does not exist.
 * @param {string} filename the database filepath
 * @returns 
 */
const openDatabase = (filename) =>
  new Promise((resolve, reject) => {
    const db = new sqlite3.Database(filename, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve(db);
      }
    });
  });
/**
 * Creats the BOOKS table if needed and returns the functions
 * @param {*} db 
 * @returns libray functions
 */
const createLibraryStore = async (db) => {
  await runQuery(db, CREATE_BOOKS_TABLE);
 /**
  * Saves a book.
  * @param {*} book 
  * @returns 
  */
  const addBook = (book) =>
    runQuery(db, INSERT_BOOK, [
      book.title,
      book.author,
      book.coverUrl,
      book.firstPublishYear,
      book.pageCount,
    ]);
  /**
   * List every saved book.
   * @returns the books
   */
  const listBooks = async () => {
    const rows = await getAllRows(db, SELECT_BOOKS);
    return rows.map((row) => ({
      id: row.Id,
      title: row.Title,
      author: row.Author,
      coverUrl: row.CoverUrl,
      firstPublishYear: row.FirstPublishYear,
      pageCount: row.PageCount,
      rating: row.Rating,
      review: row.Review,
    }));
  };
  /**
   * Replaces a saved books details
   * @param {*} id 
   * @param {*} book 
   * @param {*} review 
   * @returns 
   */
  const updateBook = (id, book, review) =>
    runQuery(db, UPDATE_BOOK, [
      book.title,
      book.author,
      book.coverUrl,
      book.firstPublishYear,
      book.pageCount,
      review.rating,
      review.review,
      id,
    ]);
  return { addBook, listBooks, updateBook };
};

module.exports = { closeDatabase, createLibraryStore, openDatabase };

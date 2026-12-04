const sqlite3 = require("sqlite3");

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

const INSERT_BOOK = `
    INSERT INTO BOOKS (Title, Author, CoverUrl, FirstPublishYear, PageCount)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT (Title, Author) DO NOTHING`;

const SELECT_BOOKS = `
    SELECT Id, Title, Author, CoverUrl, FirstPublishYear, PageCount, Rating, Review	FROM BOOKS
	ORDER BY Id DESC`;

const UPDATE_BOOK = `
    UPDATE BOOKS
    SET Title = ?, Author = ?, CoverUrl = ?, FirstPublishYear = ?, PageCount = ?, Rating = ?, Review = ?
    WHERE Id = ?`;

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

const runQuery = (db, sql, params = []) =>
  promiseFromCallback((done) => db.run(sql, params, done));

const getAllRows = (db, sql) =>
  promiseFromCallback((done) => db.all(sql, done));

const closeDatabase = (db) => promiseFromCallback((done) => db.close(done));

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

const createLibraryStore = async (db) => {
  await runQuery(db, CREATE_BOOKS_TABLE);

  const addBook = (book) =>
    runQuery(db, INSERT_BOOK, [
      book.title,
      book.author,
      book.coverUrl,
      book.firstPublishYear,
      book.pageCount,
    ]);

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

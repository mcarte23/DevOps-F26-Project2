const path = require("path");
const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const { searchBooks } = require("./model/openLibraryAPI");
const {
  openDatabase,
  closeDatabase,
  createLibraryStore,
} = require("./db/sqlite-store");
const { createBook } = require("./model/book");
const { createReview } = require("./model/review");
const PORT = process.env.PORT || 8080;
const WINDOW_TITLE = "Library App";
const LIBRARY_ERROR = "Unable to load your library.";
const SEARCH_ERROR = "Unable to search Open Library. Try again in a moment.";
const ADD_ERROR = "Unable to add that book.";
const UPDATE_ERROR = "Unable to save changes.";
const DB_PATH = path.join(__dirname, "data", "library.db");
const showLibrary = (library) => {
  return async (req, res) => {
    try {
      const books = await library.listBooks();
      res.render("page/library", { books, error: null });
    } catch (err) {
      console.error(err);
      res.render("page/library", { books: [], error: LIBRARY_ERROR });
    }
  };
};

const showAddBook = (findBooks) => {
  return async (req, res) => {
    const query = String(req.query.q ?? "").trim();
    if (!query) {
      res.render("page/addBook", { query, results: [], error: null });
      return;
    }

    try {
      const results = await findBooks(query);
      res.render("page/addBook", { query, results, error: null });
    } catch (err) {
      console.error(err);
      res.render("page/addBook", { query, results: [], error: SEARCH_ERROR });
    }
  };
};

const submitAddBook = (library) => {
  return async (req, res) => {
    try {
      console.log("--------start-------");
      console.log(req.body);
      console.log("------end-----");
      await library.addBook(req.body);
      res.redirect("/");
    } catch (err) {
      console.error(err);
      res
        .status(400)
        .render("page/addBook", { query: "", results: [], error: ADD_ERROR });
    }
  };
};

const submitUpdateBook = (library) => {
  return async (req, res) => {
    try {
      const book = createBook(req.body);
      const review = createReview(req.body);
      await library.updateBook(Number(req.params.id), book, review);
      res.redirect("/");
    } catch (err) {
      console.error(err);
      const books = await library.listBooks();
      res.status(400).render("page/library", { books, error: UPDATE_ERROR });
    }
  };
};

const createApp = (findBooks, library) => {
  const app = express();

  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "views"));
  app.locals.windowTitle = WINDOW_TITLE;

  app.use(bodyParser.urlencoded({ extended: true }));
  app.use(express.static(path.join(__dirname, "public")));
  app.use(
    "/bootstrap",
    express.static(path.join(__dirname, "node_modules", "bootstrap", "dist")),
  );

  app.get("/", showLibrary(library));
  app.get("/add_book", showAddBook(findBooks));
  app.post("/api/add_book", submitAddBook(library));
  app.post("/api/update_book/:id", submitUpdateBook(library));

  return app;
};
const openAppDatabase = async () => {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  return openDatabase(DB_PATH);
};

const start = async () => {
  const db = await openAppDatabase();
  const library = await createLibraryStore(db);

  const server = createApp(searchBooks(globalThis.fetch), library).listen(
    PORT,
    () => {
      console.log(`App listening on port ${PORT}, database at ${DB_PATH}`);
    },
  );

  const shutdown = () => server.close(() => closeDatabase(db));
  process.once("SIGTERM", shutdown);
  process.once("SIGINT", shutdown);
};

if (require.main == module) {
  start().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = { createApp };

const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const { searchBooks } = require("./model/open-library-api");

const PORT = process.env.PORT || 8080;
const WINDOW_TITLE = "Library App";
const DEFAULT_QUERY = "crime and punishment";
const LOAD_ERROR = "Unable to load books from Open Library.";

const libraryView = (books, error = null) => ({ books, error });

const showLibrary = (findBooks) => {
  return async (req, res) => {
    try {
      const books = await findBooks(DEFAULT_QUERY);
      res.render("page/library", libraryView(books));
    } catch (err) {
      console.error(err);
      res.render("page/library", libraryView([], LOAD_ERROR));
    }
  };
};

const showAddBook = (req, res) => res.render("page/add_book");

const submitAddBook = (req, res) => res.redirect("/");

const createApp = (findBooks = searchBooks(globalThis.fetch)) => {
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

  app.get("/", showLibrary(findBooks));
  app.get("/add_book", showAddBook);
  app.post("/api/add_book", submitAddBook);

  return app;
};

if (require.main == module) {
  createApp().listen(PORT, () => {
    console.log(`App listening on port ${PORT}!`);
  });
}

module.exports = { createApp, libraryView };

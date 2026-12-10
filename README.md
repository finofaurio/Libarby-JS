# Libarby-JS

Libarby-JS (The Librarby) is a small library catalog project built with browser-side JavaScript and an Express server. Visitors can browse a sample collection, search by title or author, open book details, and add or remove books from a temporary borrowed-books list.

## Main references and Figma drawing

-https://elibro.net/es/lc/bibliotecavirtualidat/inicio/
-Figma link https://www.figma.com/design/cFJSJUN8TUiSaagiOwyMRX/LIBRARBY?m=draw (only allowed users)

## Features

- Responsive catalog page styled with Bootstrap and project CSS.
- Book cards with cover images and a fallback image when a cover is unavailable.
- Live search by book title or author.
- Book-detail modal with author, category, and description.
- A sidebar list that lets visitors toggle books in and out of a borrowed-books list.
- Express endpoints that return book data as JSON.
- A 404 response for unknown routes and a JSON 404 for unknown book IDs.

## Requirements

- Node.js
- npm

## Run locally

From the project directory, install the dependencies and start the Express server:

```sh
npm install
node app.js
```

Open the catalog at <http://localhost:3000/librarby>.

## API

The server exposes these read-only endpoints:

| Method | Endpoint | Response |
| --- | --- | --- |
| `GET` | `/librarby/api/books` | The list of books |
| `GET` | `/librarby/api/books/:id` | A book matching the numeric ID |

Example:

```sh
curl http://localhost:3000/librarby/api/books
curl http://localhost:3000/librarby/api/books/1
```

Book objects use these fields:

```json
{
  "id": 1,
  "tit": "Ingles II",
  "aut": "dude...",
  "cat": "Self-Learning",
  "stk": 4,
  "rev": "Lern stuf from da englich gramar wit text n stuf"
}
```

An unknown book ID returns HTTP `404` with a JSON error object. Other unknown paths return HTTP `404` with an HTML message.

## Project structure

```text
app.js                 Express server and API routes
public/
  index.html           Catalog page
  scripts/script.js    Book model and browser interactions
  styles/styles.css    Project styles
  img/                 Logo and book cover images
```

## Current limitations

- The catalog UI and API each have their own in-memory sample book list; the browser page does not currently fetch data from the API.
- The borrowed-books list is only held in the browser page and resets when it is reloaded.
- The API is read-only and does not use a database or persist changes.
- The package's `test` script is a placeholder; no automated tests are configured yet.

import { useState, useEffect } from "react";
import axios from "axios";

const Books = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios
      .get("/api/books")
      .then((response) => setBooks(response.data.books))
      .catch((error) => console.error(error));
  }, []); // ✅ added [] so it runs only once

  //   console.log(books);
  //   console.log(books.length);
  return (
    <>
      <h1>Books Title</h1>
      <div>
        <ul>
          {books.length > 0 && books.map((b, i) => <li key={i}>{b.title}</li>)}
        </ul>
      </div>
    </>
  );
};

export default Books;

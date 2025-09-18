import axios from "axios";
import { useEffect, useState } from "react";

const BookByTitle = ({ title }) => {
  const [book, setbook] = useState(null);
  useEffect(() => {
    axios
      .get(`/api/books/${title}`)
      .then((response) => setbook(response.data.book))
      .catch((error) => console.error(error));
  }, []);
  //   console.log(book);

  return (
    <>
      {book && (
        <div>
          <h2>{book.title}</h2>
          <p>Author: {book.author}</p>
          <p>Release Year: {book.publishedYear}</p>
          <p>Genre: {book.genre.join(", ")}</p>
        </div>
      )}
    </>
  );
};

export default BookByTitle;

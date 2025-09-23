import { useState, useEffect } from "react";
import axios from "axios";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get("/api/books")
      .then((response) => setBooks(response.data.books))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []); // ✅ added [] so it runs only once

  const changeHandle = async (bookId) => {
    try {
      const response = await axios.delete(`/api/books/${bookId}`);
      if (response.data.success) {
        setBooks(response.data.books);
        alert(response.data.message);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Error deleting Book", error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  //   console.log(books);

  return (
    <>
      <h1>Books Title</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <ul>
            {books.length > 0 &&
              books.map((b) => (
                <li key={b._id}>
                  {b.title}
                  <button
                    className="btn btn-primary ms-4"
                    onClick={() => changeHandle(b._id)}
                  >
                    Delete
                  </button>{" "}
                  <br />
                  <br />
                </li>
              ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default Books;

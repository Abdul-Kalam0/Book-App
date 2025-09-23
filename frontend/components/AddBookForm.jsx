import React from "react";
import axios from "axios";
import { useState } from "react";

const AddBookForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    publishedYear: "",
    genre: "",
    language: "",
    country: "",
    rating: "",
    summary: "",
    coverImageUrl: "",
  });

  const changeHandle = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "publishedYear" || name === "rating" ? parseInt(value) : value,
    }));
  };

  const submitHandle = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/books", formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      // Axios automatically throws for status codes outside 2xx by default,
      // so if this line is reached, it's a success.
      console.log("Added Book:", response.data);
    } catch (error) {
      // Handle errors

      if (error.response) {
        // The server responded but with status outside 2xx
        console.error("Error response status:", error.response.status);
        console.error("Error data:", error.response.data);
      } else if (error.request) {
        // Request was made, but no response was received
        console.error("No response received:", error.request);
      } else {
        // Something else happened in setting up the request (wrong config, etc.)
        console.error("Error setting up request:", error.message);
      }
    }
  };

  // console.log(formData);

  return (
    <>
      <main className="bg-dark text-white">
        <div className="container py-4">
          <h1>Add New Book</h1>
          <form onSubmit={submitHandle}>
            <div className="form-group">
              <label htmlFor="title">
                Title: <span className="text-danger fs-3">*</span>
              </label>
              <br />
              <input
                id="title"
                name="title"
                value={formData.title}
                type="text"
                required={true}
                className="form-control"
                onChange={changeHandle}
              />
            </div>
            <br />
            <div className="form-group">
              <label htmlFor="author">Author: *</label> <br />
              <input
                id="author"
                name="author"
                value={formData.author}
                type="text"
                required={true}
                className="form-control"
                onChange={changeHandle}
              />
            </div>
            <br />
            <div className="form-group">
              <label htmlFor="publishedYear">Published Year:</label> <br />
              <input
                id="publishedYear"
                name="publishedYear"
                value={formData.publishedYear}
                type="number"
                required={true}
                className="form-control"
                onChange={changeHandle}
              />
            </div>
            <br />
            <div className="form-group">
              <label htmlFor="genre">Genre:</label> <br />
              <input
                id="genre"
                name="genre"
                value={formData.genre}
                type="text"
                required={true}
                className="form-control"
                onChange={changeHandle}
              />
            </div>
            <br />
            <div className="form-group">
              <label htmlFor="language">Language:</label> <br />
              <input
                id="language"
                name="language"
                value={formData.language}
                type="text"
                className="form-control"
                onChange={changeHandle}
              />
            </div>
            <br />
            <div className="form-group">
              <label htmlFor="country">Country:</label> <br />
              <input
                id="country"
                name="country"
                value={formData.country}
                type="text"
                className="form-control"
                onChange={changeHandle}
              />
            </div>
            <br />
            <div className="form-group">
              <label htmlFor="rating">Rating (1-10):</label> <br />
              <input
                id="rating"
                name="rating"
                value={formData.rating}
                type="number"
                className="form-control"
                onChange={changeHandle}
              />
            </div>
            <br />
            <div className="form-group">
              <label htmlFor="summary">summary:</label> <br />
              <input
                id="summary"
                name="summary"
                value={formData.summary}
                type="text"
                className="form-control"
                onChange={changeHandle}
              />
            </div>
            <br />
            <div className="form-group">
              <label htmlFor="coverImageUrl">coverImageUrl:</label> <br />
              <input
                id="coverImageUrl"
                name="coverImageUrl"
                value={formData.coverImageUrl}
                type="text"
                className="form-control"
                onChange={changeHandle}
              />
            </div>
            <br />
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </form>
        </div>
      </main>
    </>
  );
};

export default AddBookForm;

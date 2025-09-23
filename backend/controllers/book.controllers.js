import BookModel from "../models/Book.js";

const createBook = async (req, res) => {
  const { title, author } = req.body;
  try {
    if (!title || !author)
      return res.status(400).json({ message: "Enter details" });

    const book = await BookModel.findOne({ title });
    if (book) res.status(409).json({ message: "book Already Exist." });

    const newbook = await BookModel.create(req.body);
    res
      .status(201)
      .json({ message: "book created successfully", book: newbook });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const booksData = await BookModel.find();
    if (!booksData) return res.status(404).json({ message: "No books found" });
    res
      .status(200)
      .json({ message: "Books fetched successfully", books: booksData });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const getBookByTitle = async (req, res) => {
  const { title } = req.params;
  try {
    if (!title) return res.status(400).json({ message: "Enter valid title" });

    const bookData = await BookModel.findOne({ title });
    if (!bookData) return res.status(404).json({ message: "No books exist" });

    res
      .status(200)
      .json({ message: "Book Fetched successfully", book: bookData });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server error", error: error.message });
  }
};

const deleteBookById = async (req, res) => {
  const { bookId } = req.params;
  try {
    if (!bookId)
      return res
        .status(400)
        .json({ success: false, message: "Book Id required" });
    const book = await BookModel.findByIdAndDelete(bookId);
    if (!book)
      return res
        .status(404)
        .json({ success: false, message: "Book does not exist" });
    const books = await BookModel.find();
    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      books: books,
    });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Internal server error",
        error: error.message,
      });
  }
};

export { createBook, getAllBooks, getBookByTitle, deleteBookById };

import express from "express";
const router = express.Router();

import {
  createBook,
  getAllBooks,
  getBookByTitle,
  deleteBookById,
} from "../controllers/book.controllers.js";

router.post("/", createBook);
router.get("/", getAllBooks);
router.get("/:title", getBookByTitle);
router.delete("/:bookId", deleteBookById);

export default router;

import express from "express";
const router = express.Router();

import {
  createBook,
  getAllBooks,
  getBookByTitle,
} from "../controllers/book.controllers.js";

router.post("/", createBook);
router.get("/", getAllBooks);
router.get("/:title", getBookByTitle);

export default router;


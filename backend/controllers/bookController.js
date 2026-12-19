const mongoose = require("mongoose");
const Book = require("../models/Book");

const VALID_STATUSES = ["Want to Read", "Reading", "Completed"];

const cleanTagList = (tags) =>
  tags.map((tag) => String(tag).trim()).filter((tag) => tag !== "");

const createBook = async (req, res) => {
  try {
    const { title, author, tags, status } = req.body;

    if (!title || !author) {
      return res
        .status(400)
        .json({ message: "Title and author are required" });
    }

    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const cleanTags = Array.isArray(tags) ? cleanTagList(tags) : [];

    const book = await Book.create({
      user: req.user._id,
      title,
      author,
      tags: cleanTags,
      status,
    });

    res.status(201).json({ message: "Book added", book });
  } catch (error) {
    console.error("Create book error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

const getBooks = async (req, res) => {
  try {
    const { status, tag } = req.query;

    const filter = { user: req.user._id };

    if (status) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      filter.status = status;
    }

    if (tag) {
      filter.tags = tag;
    }

    const books = await Book.find(filter).sort({ createdAt: -1 });

    res.status(200).json({ count: books.length, books });
  } catch (error) {
    console.error("Get books error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid book id" });
    }

    const book = await Book.findOne({ _id: id, user: req.user._id });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({ book });
  } catch (error) {
    console.error("Get book error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid book id" });
    }

    const book = await Book.findOne({ _id: id, user: req.user._id });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    const { title, author, tags, status } = req.body;

    if (title !== undefined) {
      if (!String(title).trim()) {
        return res.status(400).json({ message: "Title cannot be empty" });
      }
      book.title = title;
    }

    if (author !== undefined) {
      if (!String(author).trim()) {
        return res.status(400).json({ message: "Author cannot be empty" });
      }
      book.author = author;
    }

    if (tags !== undefined) {
      if (!Array.isArray(tags)) {
        return res.status(400).json({ message: "Tags must be a list" });
      }
      book.tags = cleanTagList(tags);
    }

    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      book.status = status;
    }

    const updatedBook = await book.save();

    res.status(200).json({ message: "Book updated", book: updatedBook });
  } catch (error) {
    console.error("Update book error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid book id" });
    }

    const book = await Book.findOneAndDelete({ _id: id, user: req.user._id });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({ message: "Book deleted" });
  } catch (error) {
    console.error("Delete book error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
};
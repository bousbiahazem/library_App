const { validationResult } = require("express-validator")
const Book = require("../models/book")

exports.getAllBooks = async (req, res, next) => {
  try {
    const { genre, available, page = 1, limit = 10 } = req.query
    const filter = {}
    if (genre) {
      filter.genre = genre
    }
    if (available !== undefined) {
      filter.available = available === "true"
    }
    const books = await Book.find(filter).skip((page - 1) * limit).limit(Number(limit))
    const total = await Book.countDocuments(filter)
    res.status(200).json({
      total: total,
      page: Number(page),
      limit: Number(limit),
      books: books
    })
  } catch (error) {
    next(error)
  }
}

exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id)
    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      })
    }
    res.status(200).json(book)
  } catch (error) {
    next(error)
  }
}

exports.createBook = async (req, res, next) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(422).json({
        errors: errors.array()
      })
    }
    const existingBook = await Book.findOne({
      isbn: req.body.isbn
    })
    if (existingBook) {
      return res.status(400).json({
        message: "ISBN already exists"
      })
    }
    const book = await Book.create({
      title: req.body.title,
      author: req.body.author,
      isbn: req.body.isbn,
      genre: req.body.genre,
      publishedAt: req.body.publishedAt,
      addedBy: req.user._id
    })

    res.status(201).json(book)
  } catch (error) {
    next(error)
  }
}

exports.updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      {
        $set: req.body
      },
      {
        new: true,
        runValidators: true
      }
    )

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      })
    }

    res.status(200).json(book)
  } catch (error) {
    next(error)
  }
}

exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id)

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      })
    }

    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
const express = require("express");
const { body } = require("express-validator");
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

const { protect, restrictTo } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllBooks);
router.get("/:id", getBookById);

router.post(
  "/",
  protect,
  [
    body("title").notEmpty().withMessage("Title obligatoire"),
    body("author").notEmpty().withMessage("Author obligatoire"),
    body("isbn").notEmpty().withMessage("ISBN obligatoire"),
    body("publishedAt")
      .optional()
      .isInt({ min: 1000, max: 9999 })
      .withMessage("publishedAt doit être une année de 4 chiffres"),
  ],
  createBook
);

router.put("/:id", protect, restrictTo("admin"), updateBook);
router.delete("/:id", protect, restrictTo("admin"), deleteBook);

module.exports = router;
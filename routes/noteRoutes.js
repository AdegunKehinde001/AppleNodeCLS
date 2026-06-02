const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  createNote,
  getNotes,
  getArchivedNotes,
  updateNote,
  deleteNote,
  searchNotes,
} = require("../controllers/noteControllers");

router.use(authMiddleware);

router.post("/", createNote);

router.get("/", getNotes);

router.get("/archived", getArchivedNotes);

router.get("/search", searchNotes);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

module.exports = router;

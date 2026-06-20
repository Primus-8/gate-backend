const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const roleMiddleware =
require("../middleware/roleMiddleware");

const {
  createContent,
  getContents
} =
require("../controllers/contentController");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createContent
);

router.get(
  "/",
  authMiddleware,
  getContents
);

module.exports = router;
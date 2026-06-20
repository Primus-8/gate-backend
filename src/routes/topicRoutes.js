const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const roleMiddleware =
require("../middleware/roleMiddleware");

const {
  createTopic,
  getTopics,
  getTopicsBySubject
} =
require("../controllers/topicController");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createTopic
);

router.get(
  "/",
  authMiddleware,
  getTopics
);

router.get(
  "/subject/:subjectId",
  authMiddleware,
  getTopicsBySubject
);

module.exports = router;
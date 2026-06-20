// const express = require("express");

// const router = express.Router();

// const authMiddleware =
// require("../middleware/authMiddleware");

// const roleMiddleware =
// require("../middleware/roleMiddleware");

// const {
//   createQuestion,
//   getQuestions
// } =
// require("../controllers/questionController");

// router.post(
//   "/",
//   authMiddleware,
//   roleMiddleware("admin"),
//   createQuestion
// );

// router.get(
//   "/",
//   authMiddleware,
//   getQuestions
// );

// module.exports = router;


const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const roleMiddleware =
require("../middleware/roleMiddleware");

const {
  createQuestion,
  getQuestions,
  getQuestionsByTopic,
  getQuestionsBySubject,
  updateQuestion,
  deleteQuestion
} =
require("../controllers/questionController");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createQuestion
);

router.get(
  "/",
  authMiddleware,
  getQuestions
);

router.get(
  "/topic/:topicId",
  authMiddleware,
  getQuestionsByTopic
);

router.get(
  "/subject/:subjectId",
  authMiddleware,
  getQuestionsBySubject
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateQuestion
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteQuestion
);

module.exports = router;
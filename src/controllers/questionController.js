// const Question = require("../models/Question");

// const createQuestion = async (req, res) => {
//   try {

//     const question =
//       await Question.create(req.body);

//     res.status(201).json({
//       success: true,
//       message: "Question created successfully",
//       question
//     });

//   } catch (error) {

//     res.status(500).json({
//       success: false,
//       message: error.message
//     });

//   }
// };

// const getQuestions = async (req, res) => {
//   try {

//     const questions =
//       await Question.find()
//       .populate("subjectId")
//       .populate("topicId");

//     res.status(200).json({
//       success: true,
//       questions
//     });

//   } catch (error) {

//     res.status(500).json({
//       success: false,
//       message: error.message
//     });

//   }
// };

// module.exports = {
//   createQuestion,
//   getQuestions
// };


const Question = require("../models/Question");

const createQuestion = async (req, res) => {
  try {
    const question = await Question.create(req.body);

    res.status(201).json({
      success: true,
      message: "Question created successfully",
      question
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find()
      .populate("subjectId")
      .populate("topicId");

    res.status(200).json({
      success: true,
      questions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getQuestionsByTopic = async (req, res) => {
  try {
    const questions = await Question.find({
      topicId: req.params.topicId
    });

    res.status(200).json({
      success: true,
      questions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getQuestionsBySubject = async (req, res) => {
  try {
    const questions = await Question.find({
      subjectId: req.params.subjectId
    });

    res.status(200).json({
      success: true,
      questions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateQuestion = async (req, res) => {
  try {
    const question = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Question updated successfully",
      question
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(
      req.params.id
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Question deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createQuestion,
  getQuestions,
  getQuestionsByTopic,
  getQuestionsBySubject,
  updateQuestion,
  deleteQuestion
};
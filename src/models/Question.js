const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true
    },

    topicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Topic",
      required: true
    },

    questionCategory: {
      type: String,
      enum: ["MCQ", "PYQ"],
      required: true
    },

    questionType: {
      type: String,
      enum: ["MCQ", "MSQ", "NAT"],
      required: true
    },

    year: {
      type: Number,
      default: null
    },

    questionText: {
      type: String,
      required: true
    },

    questionImage: {
      type: String,
      default: ""
    },

    options: [
      {
        key: String,
        text: String
      }
    ],

    correctAnswer: [String],

    explanation: {
      type: String,
      default: ""
    },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium"
    },

    marks: {
      type: Number,
      default: 1
    },

    negativeMarks: {
      type: Number,
      default: 0
    },

    tags: [String],

    calculatorAllowed: {
      type: Boolean,
      default: true
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Question",
  questionSchema
);
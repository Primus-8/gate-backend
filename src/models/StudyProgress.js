const mongoose = require("mongoose");

const studyProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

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

    totalSolved: {
      type: Number,
      default: 0
    },

    correctAnswers: {
      type: Number,
      default: 0
    },

    wrongAnswers: {
      type: Number,
      default: 0
    },

    accuracy: {
      type: Number,
      default: 0
    },

    lastAttempted: Date
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "StudyProgress",
  studyProgressSchema
);
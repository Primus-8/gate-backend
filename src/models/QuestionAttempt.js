// const mongoose = require("mongoose");

// const questionAttemptSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },

//     questionId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Question",
//       required: true
//     },

//     selectedAnswer: {
//   type: [String],
//   default: []
// }

//     isCorrect: {
//       type: Boolean,
//       required: true
//     },

//     timeTaken: {
//       type: Number,
//       default: 0
//     }
//   },
//   {
//     timestamps: true
//   }
// );

// module.exports = mongoose.model(
//   "QuestionAttempt",
//   questionAttemptSchema
// );


const mongoose = require("mongoose");

const questionAttemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
      required: true
    },

    selectedAnswer: {
      type: [String],
      default: []
    },

    isCorrect: {
      type: Boolean,
      required: true
    },

    timeTaken: {
      type: Number,
      default: 0
    },

    attemptNumber: {
      type: Number,
      default: 1
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "QuestionAttempt",
  questionAttemptSchema
);
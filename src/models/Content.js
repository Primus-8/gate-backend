const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema(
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

    contentType: {
      type: String,
      enum: [
        "formula",
        "concept",
        "short_note",
        "revision_note"
      ],
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    content: {
      type: String,
      default: ""
    },

    formula: {
      displayText: String,
      latex: String
    },

    images: [
      {
        url: String,
        caption: String,
        order: Number
      }
    ],

    tags: [String],

    isImportant: {
      type: Boolean,
      default: false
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
  "Content",
  contentSchema
);
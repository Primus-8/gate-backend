const Content = require("../models/Content");

const createContent = async (req, res) => {
  try {

    const content =
      await Content.create(req.body);

    res.status(201).json({
      success: true,
      message: "Content created successfully",
      content
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getContents = async (req, res) => {
  try {

    const contents =
      await Content.find()
      .populate("subjectId")
      .populate("topicId");

    res.status(200).json({
      success: true,
      contents
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  createContent,
  getContents
};
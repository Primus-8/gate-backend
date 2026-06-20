const Topic = require("../models/Topic");
const Subject = require("../models/Subject");

const createTopic = async (req, res) => {
  try {

    const {
      subjectId,
      name,
      description
    } = req.body;

    const subject =
      await Subject.findById(subjectId);

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: "Subject not found"
      });
    }

    const topic =
      await Topic.create({
        subjectId,
        name,
        description
      });

    res.status(201).json({
      success: true,
      message: "Topic created successfully",
      topic
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getTopics = async (req, res) => {
  try {

    const topics =
      await Topic.find()
      .populate("subjectId");

    res.status(200).json({
      success: true,
      topics
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getTopicsBySubject = async (req, res) => {
  try {

    const topics =
      await Topic.find({
        subjectId: req.params.subjectId
      });

    res.status(200).json({
      success: true,
      topics
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  createTopic,
  getTopics,
  getTopicsBySubject
};
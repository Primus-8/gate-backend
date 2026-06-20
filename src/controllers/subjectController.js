const Subject = require("../models/Subject");

const createSubject = async (req, res) => {
  try {

    const {
      name,
      code,
      description
    } = req.body;

    const existingSubject =
      await Subject.findOne({
        $or: [{ name }, { code }]
      });

    if (existingSubject) {
      return res.status(400).json({
        success: false,
        message: "Subject already exists"
      });
    }

    const subject =
      await Subject.create({
        name,
        code,
        description
      });

    res.status(201).json({
      success: true,
      message: "Subject created successfully",
      subject
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getSubjects = async (req, res) => {
  try {

    const subjects =
      await Subject.find();

    res.status(200).json({
      success: true,
      subjects
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  createSubject,
  getSubjects
};
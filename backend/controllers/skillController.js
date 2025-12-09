const Skill = require("../models/Skill");

// @desc    Create a new skill
// @route   POST /api/skills
// @access  Private
const createSkill = async (req, res) => {
  try {
    const { title, category, description } = req.body;

    if (!title || !category || !description) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }

    const skill = await Skill.create({
      title,
      category,
      description,
      createdBy: req.user._id,
    });

    const populatedSkill = await Skill.findById(skill._id).populate(
      "createdBy",
      "name email"
    );
    res.status(201).json(populatedSkill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all skills
// @route   GET /api/skills
// @access  Public
const getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.find()
      .populate("createdBy", "name email bio skillsTeach skillsLearn")
      .sort({ createdAt: -1 });
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get skill by ID
// @route   GET /api/skills/:id
// @access  Public
const getSkillById = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id).populate(
      "createdBy",
      "name email bio skillsTeach skillsLearn"
    );
    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }
    res.json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSkill,
  getAllSkills,
  getSkillById,
};

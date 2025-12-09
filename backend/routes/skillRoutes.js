const express = require('express');
const router = express.Router();
const { createSkill, getAllSkills, getSkillById } = require('../controllers/skillController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createSkill);
router.get('/', getAllSkills);
router.get('/:id', getSkillById);

module.exports = router;


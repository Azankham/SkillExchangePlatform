const Request = require('../models/Request');


const Skill = require('../models/Skill');

// @desc    Create a new request
// @route   POST /api/requests
// @access  Private
const createRequest = async (req, res) => {
  try {
    const { toUser, skill } = req.body;

    if (!toUser || !skill) {
      return res.status(400).json({ message: 'Please provide toUser and skill' });
    }

    // Check if skill exists
    const skillDoc = await Skill.findById(skill);
    if (!skillDoc) {
      return res.status(404).json({ message: 'Skill not found' });
    }

    // Check if user is trying to request their own skill
    if (skillDoc.createdBy.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot request your own skill' });
    }

    // Check if request already exists
    const existingRequest = await Request.findOne({
      fromUser: req.user._id,
      toUser,
      skill,
      status: 'pending',
    });

    if (existingRequest) {
      return res.status(400).json({ message: 'Request already sent' });
    }

    const request = await Request.create({
      fromUser: req.user._id,
      toUser,
      skill,
    });

    const populatedRequest = await Request.findById(request._id)
      .populate('fromUser', 'name email')
      .populate('toUser', 'name email')
      .populate('skill', 'title category description');

    res.status(201).json(populatedRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get sent requests
// @route   GET /api/requests/sent
// @access  Private
const getSentRequests = async (req, res) => {
  try {
    const requests = await Request.find({ fromUser: req.user._id })
      .populate('toUser', 'name email')
      .populate('skill', 'title category description')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get received requests
// @route   GET /api/requests/received
// @access  Private
const getReceivedRequests = async (req, res) => {
  try {
    const requests = await Request.find({ toUser: req.user._id })
      .populate('fromUser', 'name email')
      .populate('skill', 'title category description')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Accept a request
// @route   PUT /api/requests/:id/accept
// @access  Private
const acceptRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if user is the recipient
    if (request.toUser.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to accept this request' });
    }

    request.status = 'accepted';
    await request.save();

    const populatedRequest = await Request.findById(request._id)
      .populate('fromUser', 'name email')
      .populate('toUser', 'name email')
      .populate('skill', 'title category description');

    res.json(populatedRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Reject a request
// @route   PUT /api/requests/:id/reject
// @access  Private
const rejectRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if user is the recipient
    if (request.toUser.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to reject this request' });
    }

    request.status = 'rejected';
    await request.save();

    const populatedRequest = await Request.findById(request._id)
      .populate('fromUser', 'name email')
      .populate('toUser', 'name email')
      .populate('skill', 'title category description');

    res.json(populatedRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRequest,
  getSentRequests,
  getReceivedRequests,
  acceptRequest,
  rejectRequest,
};


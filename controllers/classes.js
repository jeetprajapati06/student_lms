const Standard = require('../models/classes');

const create = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Standard name is required' });
    }

    const standard = await Standard.create({
      name,
      createdBy: req.user._id
    });

    res.status(201).json({ standard });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { create };

const Location = require('../models/location');

const createLocation = async (req, res) => {
  console.log('Request body:', req.body); // Debug log
  const { latitude, longitude } = req.body;

  if (!latitude || !longitude) {
    return res.status(400).json({ message: 'Latitude and longitude are required' });
  }

  try {
    const newLocation = new Location({ latitude, longitude });
    await newLocation.save();
    res.status(201).json({ message: 'Location stored successfully', data: newLocation });
  } catch (err) {
    console.error('Error saving location:', err); // Debug log
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createLocation };
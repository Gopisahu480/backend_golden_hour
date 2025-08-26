const express = require('express');
const { createLocation } = require('../controllers/locationController');

const router = express.Router();

router.post('/location', createLocation);

module.exports = router;
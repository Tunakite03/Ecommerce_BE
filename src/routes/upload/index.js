'use strict';

const uploadController = require('../../controllers/upload.controller');
const { asyncHandler } = require('../../helpers/asyncHandler');

const router = require('express').Router();
// Check api key

// check permission

router.post('/imageurl', asyncHandler(uploadController.uploadImageFromUrl));

module.exports = router;

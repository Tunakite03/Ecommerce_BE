'use strict';

const router = require('express').Router();

const { authenticationV2 } = require('../../auth/authUtils.js');
const accessController = require('../../controllers/access.controller.js');
const { asyncHandler } = require('../../helpers/asyncHandler.js');

// signup
router.post('/shop/signup', asyncHandler(accessController.signUp));

// login
router.post('/shop/login', asyncHandler(accessController.login));

// authentication
// logout
router.post('/shop/logout', authenticationV2, asyncHandler(accessController.logout));

router.post(
      '/shop/handlerRefreshToken',
      authenticationV2,
      asyncHandler(accessController.handlerRefreshToken),
);

module.exports = router;

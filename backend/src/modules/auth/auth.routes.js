const { Router } = require('express');
const authController = require('./auth.controller');
const { loginSchema } = require('./auth.validator');
const validateBody = require('../../middlewares/validateBody');
const authMiddleware = require('../../middlewares/authMiddleware');
const asyncHandler = require('../../middlewares/asyncHandler');

const router = Router();

router.post('/login', validateBody(loginSchema), asyncHandler(authController.login));
router.get('/me', authMiddleware, asyncHandler(authController.me));

module.exports = router;

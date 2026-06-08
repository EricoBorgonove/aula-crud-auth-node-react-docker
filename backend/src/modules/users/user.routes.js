const { Router } = require('express');
const userController = require('./user.controller');
const { createUserSchema, updateUserSchema } = require('./user.validator');
const validateBody = require('../../middlewares/validateBody');
const authMiddleware = require('../../middlewares/authMiddleware');
const asyncHandler = require('../../middlewares/asyncHandler');

const router = Router();

// Público: qualquer pessoa pode criar uma conta.
router.post('/', validateBody(createUserSchema), asyncHandler(userController.create));

// Protegido: precisa estar logado.
router.get('/', authMiddleware, asyncHandler(userController.list));
router.get('/:id', authMiddleware, asyncHandler(userController.show));
router.put('/:id', authMiddleware, validateBody(updateUserSchema), asyncHandler(userController.update));
router.delete('/:id', authMiddleware, asyncHandler(userController.remove));

module.exports = router;

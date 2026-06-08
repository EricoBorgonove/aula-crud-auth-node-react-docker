const { z } = require('zod');

const createUserSchema = z.object({
  name: z
    .string({ required_error: 'O nome é obrigatório.' })
    .trim()
    .min(3, 'O nome deve ter pelo menos 3 caracteres.')
    .max(120, 'O nome deve ter no máximo 120 caracteres.'),
  email: z
    .string({ required_error: 'O e-mail é obrigatório.' })
    .trim()
    .email('Informe um e-mail válido.')
    .max(160, 'O e-mail deve ter no máximo 160 caracteres.')
    .transform((email) => email.toLowerCase()),
  password: z
    .string({ required_error: 'A senha é obrigatória.' })
    .min(6, 'A senha deve ter pelo menos 6 caracteres.')
    .max(60, 'A senha deve ter no máximo 60 caracteres.')
});

const updateUserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'O nome deve ter pelo menos 3 caracteres.')
    .max(120, 'O nome deve ter no máximo 120 caracteres.')
    .optional(),
  email: z
    .string()
    .trim()
    .email('Informe um e-mail válido.')
    .max(160, 'O e-mail deve ter no máximo 160 caracteres.')
    .transform((email) => email.toLowerCase())
    .optional(),
  password: z
    .string()
    .min(6, 'A senha deve ter pelo menos 6 caracteres.')
    .max(60, 'A senha deve ter no máximo 60 caracteres.')
    .optional()
}).refine((data) => Object.keys(data).length > 0, {
  message: 'Informe pelo menos um campo para atualizar.'
});

module.exports = {
  createUserSchema,
  updateUserSchema
};

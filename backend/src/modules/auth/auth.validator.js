const { z } = require('zod');

const loginSchema = z.object({
  email: z
    .string({ required_error: 'O e-mail é obrigatório.' })
    .trim()
    .email('Informe um e-mail válido.')
    .transform((email) => email.toLowerCase()),
  password: z
    .string({ required_error: 'A senha é obrigatória.' })
    .min(1, 'Informe a senha.')
});

module.exports = {
  loginSchema
};

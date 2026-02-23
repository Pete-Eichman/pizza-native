import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signInSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

export const pizzaSchema = z.object({
  name: z.string().min(1, 'Give your pizza a name').max(50),
  toppings: z.array(z.string()).max(4),
  mode: z.enum(['whole', 'half']).optional().default('whole'),
  leftToppings: z.array(z.string()).max(4).optional().default([]),
  rightToppings: z.array(z.string()).max(4).optional().default([]),
  animation: z.enum(['cw', 'ccw', 'wave', 'wave-ccw', 'flip']).nullable().optional(),
  filter: z.enum(['mono', 'neon', 'negative']).nullable().optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type PizzaInput = z.infer<typeof pizzaSchema>;

import { registerSchema, signInSchema, pizzaSchema } from '@/lib/validation';

describe('registerSchema', () => {
  it('accepts valid input', () => {
    const result = registerSchema.safeParse({
      name: 'Mario',
      email: 'mario@pizza.com',
      password: 'mushroom123',
    });
    expect(result.success).toBe(true);
  });

  it('rejects a short name', () => {
    const result = registerSchema.safeParse({
      name: 'M',
      email: 'mario@pizza.com',
      password: 'mushroom123',
    });
    expect(result.success).toBe(false);
  });

  it('rejects an invalid email', () => {
    const result = registerSchema.safeParse({
      name: 'Mario',
      email: 'not-an-email',
      password: 'mushroom123',
    });
    expect(result.success).toBe(false);
  });

  it('rejects a short password', () => {
    const result = registerSchema.safeParse({
      name: 'Mario',
      email: 'mario@pizza.com',
      password: '12345',
    });
    expect(result.success).toBe(false);
  });
});

describe('signInSchema', () => {
  it('accepts valid credentials', () => {
    const result = signInSchema.safeParse({
      email: 'mario@pizza.com',
      password: 'mushroom123',
    });
    expect(result.success).toBe(true);
  });

  it('rejects empty password', () => {
    const result = signInSchema.safeParse({
      email: 'mario@pizza.com',
      password: '',
    });
    expect(result.success).toBe(false);
  });
});

describe('pizzaSchema', () => {
  it('accepts a valid pizza', () => {
    const result = pizzaSchema.safeParse({
      name: 'The Margherita',
      toppings: ['pepperoni', 'mushroom'],
    });
    expect(result.success).toBe(true);
  });

  it('rejects an unnamed pizza', () => {
    const result = pizzaSchema.safeParse({
      name: '',
      toppings: ['pepperoni'],
    });
    expect(result.success).toBe(false);
  });

  it('rejects more than 4 toppings', () => {
    const result = pizzaSchema.safeParse({
      name: 'Too Much',
      toppings: ['a', 'b', 'c', 'd', 'e'],
    });
    expect(result.success).toBe(false);
  });

  it('defaults mode to whole', () => {
    const result = pizzaSchema.safeParse({
      name: 'Classic',
      toppings: ['olive'],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.mode).toBe('whole');
    }
  });
});

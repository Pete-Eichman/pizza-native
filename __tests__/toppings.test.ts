import { TOPPING_CONFIGS, MAX_TOPPINGS } from '@/constants/toppings';
import { TOPPING_IDS } from '@/constants/toppings';

describe('Topping constants', () => {
  it('has 10 toppings configured', () => {
    expect(Object.keys(TOPPING_CONFIGS)).toHaveLength(10);
  });

  it('TOPPING_IDS matches TOPPING_CONFIGS keys', () => {
    expect(TOPPING_IDS.sort()).toEqual(Object.keys(TOPPING_CONFIGS).sort());
  });

  it('MAX_TOPPINGS is 4', () => {
    expect(MAX_TOPPINGS).toBe(4);
  });

  it('every topping has required color fields', () => {
    for (const [id, config] of Object.entries(TOPPING_CONFIGS)) {
      expect(config.id).toBe(id);
      expect(config.label).toBeTruthy();
      expect(config.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(config.accentColor).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(config.neonColor).toHaveLength(3);
    }
  });
});

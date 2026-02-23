export type AnimationType = 'cw' | 'ccw' | 'wave' | 'wave-ccw' | 'flip' | null;
export type FilterType = 'mono' | 'neon' | 'negative' | null;
export type PizzaMode = 'whole' | 'half';

export interface SavedPizza {
  id: string;
  name: string;
  toppings: string[];
  mode: PizzaMode;
  leftToppings: string[];
  rightToppings: string[];
  animation: string | null;
  filter: string | null;
  createdAt: string;
}

export interface ToppingConfig {
  id: string;
  label: string;
  color: string;
  accentColor: string;
  neonColor: [number, number, number];
}

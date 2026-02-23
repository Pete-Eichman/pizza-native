import type { ToppingConfig } from '@/types/pizza';

export const MAX_TOPPINGS = 4;

export const TOPPING_CONFIGS: Record<string, ToppingConfig> = {
  pepperoni: {
    id: 'pepperoni',
    label: 'Pepperoni',
    color: '#C23B22',
    accentColor: '#A83020',
    neonColor: [255, 20, 30],
  },
  mushroom: {
    id: 'mushroom',
    label: 'Mushrooms',
    color: '#C4A87C',
    accentColor: '#F5F0E0',
    neonColor: [180, 220, 255],
  },
  olive: {
    id: 'olive',
    label: 'Olives',
    color: '#2D2D2D',
    accentColor: '#8B8B3A',
    neonColor: [30, 180, 200],
  },
  pepper: {
    id: 'pepper',
    label: 'Peppers',
    color: '#4A8C3F',
    accentColor: '#367030',
    neonColor: [30, 255, 80],
  },
  pineapple: {
    id: 'pineapple',
    label: 'Pineapple',
    color: '#F4D03F',
    accentColor: '#D4AC0D',
    neonColor: [255, 200, 30],
  },
  ham: {
    id: 'ham',
    label: 'Ham',
    color: '#E8A0BF',
    accentColor: '#CC7A9F',
    neonColor: [255, 110, 170],
  },
  chicken: {
    id: 'chicken',
    label: 'Chicken',
    color: '#F0C27A',
    accentColor: '#D4A04A',
    neonColor: [255, 180, 50],
  },
  onion: {
    id: 'onion',
    label: 'Onion',
    color: '#D8BFD8',
    accentColor: '#B08FB0',
    neonColor: [200, 50, 255],
  },
  bacon: {
    id: 'bacon',
    label: 'Bacon',
    color: '#8B2500',
    accentColor: '#CD3700',
    neonColor: [200, 30, 20],
  },
  ranch: {
    id: 'ranch',
    label: 'Ranch',
    color: '#EBEDF0',
    accentColor: '#D5D8DC',
    neonColor: [235, 240, 255],
  },
};

/** All topping IDs in display order */
export const TOPPING_IDS = Object.keys(TOPPING_CONFIGS);

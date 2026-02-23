import { api } from './api';
import type { SavedPizza, PizzaMode, AnimationType, FilterType } from '@/types/pizza';

interface SavePizzaParams {
  name: string;
  toppings: string[];
  mode?: PizzaMode;
  leftToppings?: string[];
  rightToppings?: string[];
  animation?: AnimationType;
  filter?: FilterType;
}

export async function getUserPizzas(): Promise<{ pizzas?: SavedPizza[]; error?: string }> {
  const result = await api.get<SavedPizza[]>('/pizzas');
  if (result.error) return { error: result.error };
  return { pizzas: result.data };
}

export async function savePizza(data: SavePizzaParams): Promise<{ pizza?: SavedPizza; error?: string }> {
  const result = await api.post<SavedPizza>('/pizzas', data);
  if (result.error) return { error: result.error };
  return { pizza: result.data };
}

export async function deletePizza(id: string): Promise<{ success?: boolean; error?: string }> {
  const result = await api.delete<{ success: boolean }>(`/pizzas/${id}`);
  if (result.error) return { error: result.error };
  return { success: true };
}

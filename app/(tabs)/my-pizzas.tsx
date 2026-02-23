import { StyleSheet, FlatList, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';

// Placeholder data — will be replaced with API calls
const PLACEHOLDER_PIZZAS = [
  { id: '1', name: 'Classic Pepperoni', toppings: ['pepperoni'], createdAt: '2026-02-20' },
  { id: '2', name: 'Veggie Supreme', toppings: ['mushroom', 'olive', 'pepper', 'onion'], createdAt: '2026-02-21' },
  { id: '3', name: 'Hawaiian', toppings: ['ham', 'pineapple'], createdAt: '2026-02-22' },
];

function PizzaCard({ pizza }: { pizza: typeof PLACEHOLDER_PIZZAS[0] }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.cardHeader}>
        <ThemedText type="defaultSemiBold">{pizza.name}</ThemedText>
        <ThemedText style={styles.date}>{pizza.createdAt}</ThemedText>
      </View>
      <ThemedText style={styles.toppings}>
        {pizza.toppings.join(', ')}
      </ThemedText>
    </Pressable>
  );
}

export default function MyPizzasScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <FlatList
        data={PLACEHOLDER_PIZZAS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PizzaCard pizza={item} />}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <ThemedView style={styles.header}>
            <ThemedText type="subtitle">Your Saved Pizzas</ThemedText>
            <ThemedText style={styles.description}>
              Tap a pizza to load it in the builder.
            </ThemedText>
          </ThemedView>
        }
        ListEmptyComponent={
          <ThemedView style={styles.empty}>
            <ThemedText style={styles.emptyEmoji}>🍕</ThemedText>
            <ThemedText style={styles.emptyText}>
              No saved pizzas yet. Create one in the Builder!
            </ThemedText>
          </ThemedView>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  description: {
    opacity: 0.6,
    fontSize: 14,
    marginTop: 4,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: Colors.light.surface,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    opacity: 0.5,
  },
  toppings: {
    fontSize: 13,
    opacity: 0.7,
    textTransform: 'capitalize',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    opacity: 0.5,
    textAlign: 'center',
  },
});

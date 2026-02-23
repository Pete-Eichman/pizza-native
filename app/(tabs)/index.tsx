import { StyleSheet, ScrollView, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path, G } from 'react-native-svg';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TOPPING_CONFIGS, TOPPING_IDS } from '@/constants/toppings';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

function PizzaPreview() {
  return (
    <View style={styles.pizzaContainer}>
      <Svg width={240} height={240} viewBox="0 0 240 240">
        <Circle cx={120} cy={120} r={110} fill="#D4A574" />
        <Circle cx={120} cy={120} r={95} fill="#C23B22" />
        <Circle cx={120} cy={120} r={90} fill="#F5DEB3" />
        <G>
          <Circle cx={90} cy={80} r={12} fill="#C23B22" opacity={0.9} />
          <Circle cx={150} cy={100} r={12} fill="#C23B22" opacity={0.9} />
          <Circle cx={110} cy={150} r={12} fill="#C23B22" opacity={0.9} />
          <Path d="M 60 130 Q 70 115 80 130" fill="#C4A87C" />
          <Path d="M 160 140 Q 170 125 180 140" fill="#C4A87C" />
          <Circle cx={130} cy={70} r={8} fill="#2D2D2D" />
          <Circle cx={130} cy={70} r={4} fill="#8B8B3A" />
        </G>
      </Svg>
    </View>
  );
}

export default function BuilderScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.emoji}>🍕</ThemedText>
          <ThemedText type="subtitle" style={styles.subtitle}>
            Build Your Pizza
          </ThemedText>
          <ThemedText style={styles.description}>
            Select toppings, choose animations, and create your masterpiece.
          </ThemedText>
        </ThemedView>

        {/* Pizza preview */}
        <PizzaPreview />

        {/* Topping selector */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Toppings
          </ThemedText>
          <View style={styles.toppingGrid}>
            {TOPPING_IDS.map((id) => {
              const config = TOPPING_CONFIGS[id];
              return (
                <Pressable
                  key={id}
                  style={({ pressed }) => [
                    styles.toppingButton,
                    pressed && styles.toppingButtonPressed,
                  ]}
                >
                  <View
                    style={[styles.toppingDot, { backgroundColor: config.color }]}
                  />
                  <Text style={styles.toppingLabel}>{config.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
    paddingTop: 8,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 4,
  },
  description: {
    textAlign: 'center',
    opacity: 0.7,
    fontSize: 14,
  },
  pizzaContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  toppingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  toppingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.light.background,
    gap: 6,
  },
  toppingButtonPressed: {
    opacity: 0.7,
  },
  toppingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  toppingLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.light.text,
  },
});

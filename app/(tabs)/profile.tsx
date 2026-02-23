import { StyleSheet, View, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';

export default function ProfileScreen() {
  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => {
            console.log('Sign out');
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        {/* Avatar placeholder */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <ThemedText style={styles.avatarText}>🍕</ThemedText>
          </View>
          <ThemedText type="subtitle" style={styles.name}>
            Pizza Lover
          </ThemedText>
          <ThemedText style={styles.email}>user@example.com</ThemedText>
        </View>

        {/* Settings list */}
        <ThemedView style={styles.settingsGroup}>
          <Pressable style={styles.settingsRow}>
            <ThemedText>Theme</ThemedText>
            <ThemedText style={styles.settingsValue}>System</ThemedText>
          </Pressable>

          <View style={styles.divider} />

          <Pressable style={styles.settingsRow}>
            <ThemedText>Edit Profile</ThemedText>
            <ThemedText style={styles.arrow}>›</ThemedText>
          </Pressable>

          <View style={styles.divider} />

          <Pressable style={styles.settingsRow}>
            <ThemedText>About PizzaPostr</ThemedText>
            <ThemedText style={styles.arrow}>›</ThemedText>
          </Pressable>
        </ThemedView>

        {/* Sign out */}
        <Pressable
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && styles.signOutPressed,
          ]}
          onPress={handleSignOut}
        >
          <ThemedText style={styles.signOutText}>Sign Out</ThemedText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  avatarContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.light.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 36,
  },
  name: {
    marginBottom: 2,
  },
  email: {
    opacity: 0.6,
    fontSize: 14,
  },
  settingsGroup: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 16,
  },
  settingsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingsValue: {
    opacity: 0.5,
  },
  arrow: {
    fontSize: 20,
    opacity: 0.3,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.light.border,
    marginLeft: 16,
  },
  signOutButton: {
    marginTop: 32,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#fee2e2',
    alignItems: 'center',
  },
  signOutPressed: {
    opacity: 0.7,
  },
  signOutText: {
    color: '#dc2626',
    fontWeight: '600',
  },
});

import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DeviceInfo from 'react-native-device-info';
import Icon from '../components/Icon';
import { useAuthStore } from '../store/authStore';
import { colors } from '../theme/colors';

const APP_VERSION = `Version ${DeviceInfo.getVersion()} (${DeviceInfo.getBuildNumber()})`;

export default function AppDrawerContent(
  props: DrawerContentComponentProps,
): React.JSX.Element {
  const logout = useAuthStore(state => state.logout);
  const isBusy = useAuthStore(state => state.isBusy);
  const insets = useSafeAreaInsets();

  const confirmLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Header + menu items */}
      <DrawerContentScrollView {...props}>
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>T</Text>
          </View>
          <Text style={styles.appName}>Tsign</Text>
        </View>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* Footer: logout + app version */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.logoutPressed,
          ]}
          onPress={confirmLogout}
          disabled={isBusy}
          accessibilityRole="button"
        >
          {isBusy ? (
            <ActivityIndicator color={colors.error} />
          ) : (
            <>
              <Icon name="logout" size={20} color={colors.error} />
              <Text style={styles.logoutText}>Log out</Text>
            </>
          )}
        </Pressable>
        <Text style={styles.versionText}>{APP_VERSION}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 20,
    marginBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.sfBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  logoText: {
    color: colors.surface,
    fontSize: 20,
    fontWeight: '700',
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.error,
  },
  logoutPressed: {
    backgroundColor: '#fdecea',
  },
  logoutText: {
    color: colors.error,
    fontSize: 16,
    fontWeight: '600',
  },
  versionText: {
    marginTop: 12,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

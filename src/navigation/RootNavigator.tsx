import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '../store/authStore';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../types/navigation';
import LoginScreen from '../screens/auth/LoginScreen';
import NewDocumentScreen from '../screens/documents/NewDocumentScreen';
import AppDrawer from './AppDrawer';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator(): React.JSX.Element {
  const status = useAuthStore(state => state.status);

  // While checking for an existing session, show a simple splash
  if (status === 'checking') {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={colors.surface} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {status === 'signedIn' ? (
        <>
          <Stack.Screen
            name="Main"
            component={AppDrawer}
            options={{ statusBarStyle: 'light' }}
          />
          <Stack.Screen
            name="NewDocument"
            component={NewDocumentScreen}
            options={{
              presentation: 'modal',
              headerShown: true,
              title: 'New Document',
              headerStyle: { backgroundColor: colors.sfBlue },
              headerTintColor: colors.surface,
            }}
          />
        </>
      ) : (
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ statusBarStyle: 'dark' }}
        />
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.sfBlue,
  },
});

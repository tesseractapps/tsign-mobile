import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { StripeProvider } from '@stripe/stripe-react-native';
import * as Sentry from '@sentry/react-native';

import { env } from './config/env';
import { queryClient } from './config/queryClient';
import { useAuthStore } from './store/authStore';
import RootNavigator from './navigation/RootNavigator';

// Initialize Sentry once, before the app renders
Sentry.init({
  dsn: env.sentryDsn,
  enabled: !!env.sentryDsn && !__DEV__,
  environment: env.appEnvironment,
  tracesSampleRate: 0.2,
});

function App(): React.JSX.Element {
  const checkSession = useAuthStore(state => state.checkSession);

  // Restore an existing Salesforce session on app start
  useEffect(() => {
    checkSession();
  }, [checkSession]);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StripeProvider
          publishableKey={env.stripePublishableKey}
          merchantIdentifier={env.stripeMerchantIdentifier}
          urlScheme={env.stripeUrlScheme}
        >
          <QueryClientProvider client={queryClient}>
            <NavigationContainer>
              <RootNavigator />
            </NavigationContainer>
          </QueryClientProvider>
        </StripeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});

export default Sentry.wrap(App);

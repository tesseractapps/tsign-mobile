import './config/sentry'; // must stay first: starts Sentry before anything else loads
import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClientProvider } from '@tanstack/react-query';
import { StripeProvider } from '@stripe/stripe-react-native';
import * as Sentry from '@sentry/react-native';

import { env } from './config/env';
import { queryClient } from './config/queryClient';
import { useAuthStore } from './store/authStore';
import RootNavigator from './navigation/RootNavigator';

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
            <Sentry.NavigationContainer>
              <RootNavigator />
            </Sentry.NavigationContainer>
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

import { AppState, Platform } from 'react-native';
import type { AppStateStatus } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {
  MutationCache,
  QueryCache,
  QueryClient,
  focusManager,
  onlineManager,
} from '@tanstack/react-query';
import { reportError } from '../utils/reportError';

// Only the first key segment is sent to Sentry; the rest can hold record ids or search text.
const keyName = (key: readonly unknown[] | undefined) =>
  typeof key?.[0] === 'string' ? key[0] : 'unnamed';

export const queryClient = new QueryClient({
  // Called once per failed request, after its retries are used up
  queryCache: new QueryCache({
    onError: (error, query) =>
      reportError(`Query ${keyName(query.queryKey)}`, error),
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _result, mutation) =>
      reportError(`Mutation ${keyName(mutation.options.mutationKey)}`, error),
  }),
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 60 * 1000, // 1 minute
    },
    mutations: {
      retry: 0,
    },
  },
});

// Pause queries when offline and refetch when the connection comes back
onlineManager.setEventListener(setOnline =>
  NetInfo.addEventListener(state => {
    setOnline(!!state.isConnected);
  }),
);

// Refetch stale queries when the app returns to the foreground
function onAppStateChange(status: AppStateStatus) {
  if (Platform.OS !== 'web') {
    focusManager.setFocused(status === 'active');
  }
}

AppState.addEventListener('change', onAppStateChange);

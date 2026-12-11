import { AppState, Platform } from 'react-native';
import type { AppStateStatus } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {
  QueryClient,
  focusManager,
  onlineManager,
} from '@tanstack/react-query';

export const queryClient = new QueryClient({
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

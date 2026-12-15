import { oauth } from 'react-native-force';
import type { AuthCredentials } from '../types/salesforce';
import { authLog, authLogError, describeCredentials } from '../utils/authLog';

// While the login page is open, log every few seconds so a hang is visible.
const WAITING_LOG_INTERVAL_MS = 10000;

/**
 * Promise wrappers around the callback-based Salesforce Mobile SDK oauth API.
 */

/** Resolves with stored credentials if the user is already logged in, rejects otherwise. */
export const getCredentials = (): Promise<AuthCredentials> =>
  new Promise((resolve, reject) => {
    authLog('getCredentials: asking SDK for a stored session');
    oauth.getAuthCredentials(
      (credentials: unknown) => {
        authLog('getCredentials: found session', describeCredentials(credentials));
        resolve(credentials as AuthCredentials);
      },
      (error: unknown) => {
        authLog('getCredentials: no stored session', { error });
        reject(error);
      },
    );
  });

/** Opens the Salesforce login page and resolves once the user has signed in. */
export const authenticate = (): Promise<AuthCredentials> =>
  new Promise((resolve, reject) => {
    const started = Date.now();
    authLog('authenticate: calling oauth.authenticate (SDK opens login page)');
    const waiting = setInterval(() => {
      authLog(
        `authenticate: still waiting for SDK after ${Math.round(
          (Date.now() - started) / 1000,
        )}s (login page has not returned to the app)`,
      );
    }, WAITING_LOG_INTERVAL_MS);
    oauth.authenticate(
      (credentials: unknown) => {
        clearInterval(waiting);
        authLog('authenticate: SDK returned success', describeCredentials(credentials));
        resolve(credentials as AuthCredentials);
      },
      (error: unknown) => {
        clearInterval(waiting);
        authLogError('authenticate: SDK returned error', error);
        reject(error);
      },
    );
  });

/** Logs the current user out and clears the stored credentials. */
export const logout = (): Promise<void> =>
  new Promise((resolve, reject) => {
    authLog('logout: calling oauth.logout');
    oauth.logout(
      () => {
        authLog('logout: done');
        resolve();
      },
      (error: unknown) => {
        authLogError('logout: SDK returned error', error);
        reject(error);
      },
    );
  });

/** Turns any SDK error into a readable message. */
export const toErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  try {
    return JSON.stringify(error);
  } catch {
    return 'Unknown error';
  }
};

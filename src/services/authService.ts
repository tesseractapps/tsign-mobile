import { oauth } from 'react-native-force';
import type { AuthCredentials } from '../types/salesforce';

/**
 * Promise wrappers around the callback-based Salesforce Mobile SDK oauth API.
 */

/** Resolves with stored credentials if the user is already logged in, rejects otherwise. */
export const getCredentials = (): Promise<AuthCredentials> =>
  new Promise((resolve, reject) => {
    oauth.getAuthCredentials(
      (credentials: unknown) => resolve(credentials as AuthCredentials),
      (error: unknown) => reject(error),
    );
  });

/** Opens the Salesforce login page and resolves once the user has signed in. */
export const authenticate = (): Promise<AuthCredentials> =>
  new Promise((resolve, reject) => {
    oauth.authenticate(
      (credentials: unknown) => resolve(credentials as AuthCredentials),
      (error: unknown) => reject(error),
    );
  });

/** Logs the current user out and clears the stored credentials. */
export const logout = (): Promise<void> =>
  new Promise((resolve, reject) => {
    oauth.logout(
      () => resolve(),
      (error: unknown) => reject(error),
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

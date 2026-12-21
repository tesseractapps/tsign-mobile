import { net, oauth } from 'react-native-force';
import type { QueryResponse } from '../types/salesforce';

/**
 * Runs a SOQL query through the Salesforce Mobile SDK and returns a Promise,
 * so it can be used directly as a React Query queryFn.
 */
export const soqlQuery = <T>(soql: string): Promise<QueryResponse<T>> =>
  new Promise((resolve, reject) => {
    net.query(
      soql,
      (response: unknown) => resolve(response as QueryResponse<T>),
      (error: unknown) => reject(error),
    );
  });

export const getUserId = (): Promise<string> =>
  new Promise((resolve, reject) => {
    oauth.getAuthCredentials(
      (creds: any) => resolve(creds.userId),
      (error: unknown) => reject(error),
    );
  });
export const salesforcePatch = <T = void>(
  objectType: string,
  recordId: string,
  fields: Record<string, unknown>,
): Promise<T> =>
  new Promise((resolve, reject) => {
    net.update(
      objectType,
      recordId,
      fields,
      (response: unknown) => resolve(response as T),
      (error: unknown) => reject(error),
    );
  });

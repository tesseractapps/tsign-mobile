import { net } from 'react-native-force';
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

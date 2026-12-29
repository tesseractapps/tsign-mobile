import * as Sentry from '@sentry/react-native';
import { net } from 'react-native-force';
import type { QueryResponse } from '../types/salesforce';

/**
 * Runs a SOQL query through the Salesforce Mobile SDK and returns a Promise,
 * so it can be used directly as a React Query queryFn.
 * Traced by hand because the SDK's native requests are invisible to Sentry. The SOQL text is
 * left out of the span because it can contain customer data.
 */
export const soqlQuery = <T>(soql: string): Promise<QueryResponse<T>> =>
  Sentry.startSpan(
    { name: 'Salesforce SOQL query', op: 'http.client' },
    () =>
      new Promise<QueryResponse<T>>((resolve, reject) => {
        net.query(
          soql,
          (response: unknown) => resolve(response as QueryResponse<T>),
          (error: unknown) => reject(error),
        );
      }),
  );

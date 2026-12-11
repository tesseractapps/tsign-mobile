/**
 * Salesforce SOQL query response structure
 */
export interface QueryResponse<T> {
  records: T[];
  totalSize?: number;
  done?: boolean;
}

/**
 * Contact record structure from Salesforce
 */
export interface ContactRecord {
  Id: string;
  Name: string;
}

/**
 * Credentials returned by the Salesforce Mobile SDK after login
 */
export interface AuthCredentials {
  accessToken: string;
  instanceUrl: string;
  userId: string;
  orgId?: string;
  loginUrl?: string;
  [key: string]: unknown;
}

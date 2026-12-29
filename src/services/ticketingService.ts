import { net } from 'react-native-force';
import { DropdownOptions } from '../types/ticketing';

/**
 * Promise wrapper for net.query
 */
function queryAsync<T = any>(soql: string): Promise<T> {
  return new Promise((resolve, reject) => {
    net.query(
      soql,
      (response: T) => resolve(response),
      (error: any) => reject(error),
    );
  });
}

/**
 * Promise wrapper for net.create
 */
function createAsync(
  objtype: string,
  fields: Record<string, unknown>,
): Promise<any> {
  return new Promise((resolve, reject) => {
    net.create(
      objtype,
      fields,
      (response: any) => resolve(response),
      (error: any) => reject(error),
    );
  });
}

/**
 * Query tsign__Ticket__c to get dropdown options
 */
export async function fetchDropdownOptions(): Promise<DropdownOptions> {
  const soql = `
    SELECT Priority__c, Module__c, Category__c, Platform__c
    FROM tsign__Ticket__c
    LIMIT 2000
  `;

  const response: any = await queryAsync(soql);
  const records = response.records || [];

  const extract = (field: string): string[] => {
    const set = new Set<string>();
    records.forEach((r: any) => {
      if (r[field]) set.add(r[field]);
    });
    return Array.from(set).sort();
  };

  return {
    priority: extract('Priority__c'),
    module: extract('Module__c'),
    category: extract('Category__c'),
    platform: extract('Platform__c'),
  };
}

/**
 * Create ticket record
 */
export async function createTicket(
  data: Record<string, any>,
): Promise<{ id: string }> {
  const result: any = await createAsync('tsign__Ticket__c', data);
  return { id: result.id };
}

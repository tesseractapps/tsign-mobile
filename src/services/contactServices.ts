import { net } from 'react-native-force';
import { soqlQuery, getUserId } from './salesforceApi';

export type ContactRow = {
  Id: string;
  Name: string;
  First_Name__c?: string | null;
  Last_Name__c?: string | null;
  Email__c?: string | null;
  Contact_Number__c?: string | null;
  TSign_Organisation__c?: string | null;
  Address_Data__c?: string | null;
  Address__Street__s?: string | null;
  Address__City__s?: string | null;
  Address__StateCode__s?: string | null;
  Address__PostalCode__s?: string | null;
  Address__CountryCode__s?: string | null;
};

export async function fetchContacts(): Promise<ContactRow[]> {
  const userId = await getUserId();

  const userRes = await soqlQuery<{
    Id: string;
    TSign_Org_Id__c: string | null;
  }>(
    `SELECT Id, TSign_Org_Id__c
     FROM User
     WHERE Id = '${userId}'
     LIMIT 1`,
  );
  const orgId = userRes.records[0]?.TSign_Org_Id__c;

  const fields = `
    Id, Name, First_Name__c, Last_Name__c, Email__c, Contact_Number__c,
    TSign_Organisation__c, Address_Data__c,
    Address__Street__s, Address__City__s, Address__StateCode__s,
    Address__PostalCode__s, Address__CountryCode__s
  `;

  const soql = orgId
    ? `SELECT ${fields}
       FROM TSign_Contact__c
       WHERE TSign_Organisation__c = '${orgId}'
       ORDER BY LastModifiedDate DESC
       LIMIT 50`
    : `SELECT ${fields}
       FROM TSign_Contact__c
       ORDER BY LastModifiedDate DESC
       LIMIT 50`;

  const res = await soqlQuery<ContactRow>(soql);
  return res.records;
}

// Optional: fetch a single contact by Id
export async function fetchContactById(
  contactId: string,
): Promise<ContactRow | null> {
  const res = await soqlQuery<ContactRow>(
    `SELECT Id, Name, First_Name__c, Last_Name__c, Email__c, Contact_Number__c, TSign_Organisation__c,Address_Data__c
     FROM TSign_Contact__c
     WHERE Id = '${contactId}'
     LIMIT 1`,
  );
  return res.records[0] ?? null;
}

export function updateContact(
  contactId: string,
  fields: Record<string, any>,
): Promise<any> {
  return new Promise((resolve, reject) => {
    net.update(
      'TSign_Contact__c',
      contactId,
      fields,
      (response: any) => resolve(response),
      (error: any) => reject(error),
    );
  });
}

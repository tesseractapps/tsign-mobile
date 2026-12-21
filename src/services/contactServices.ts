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
};

export async function fetchContacts(): Promise<ContactRow[]> {
  const userId = await getUserId();

  // 1. Get current user's Org Id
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

  const soql = orgId
    ? `SELECT Id, Name, First_Name__c, Last_Name__c, Email__c, Contact_Number__c, TSign_Organisation__c,Address_Data__c
       FROM TSign_Contact__c
       WHERE TSign_Organisation__c = '${orgId}'
       ORDER BY LastModifiedDate DESC
       LIMIT 50`
    : `SELECT Id, Name, First_Name__c, Last_Name__c, Email__c, Contact_Number__c, TSign_Organisation__c,Address_Data__c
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

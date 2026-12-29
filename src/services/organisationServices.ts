import { soqlQuery, getUserId } from './salesforceApi';
import { net } from 'react-native-force';
export type OrganisationDetailsRow = {
  Id: string;
  Name: string;
  Email__c: string | null;
  Phone__c: string | null;
  Legal_Name__c: string | null;
  Business_Type__c: string | null;
  Market__c: string | null;
  Address_Latest__c: string | null; // formula — read only
  Address__Street__s: string | null; // ← new
  Address__City__s: string | null; // ← new
  Address__StateCode__s: string | null; // ← new
  Address__PostalCode__s: string | null; // ← new
  Address__CountryCode__s: string | null; // ← new
  Account_Type__c: string | null;
  Active__c: boolean | null;
  Interval__c: string | null;
  Plan_Start_Date__c: string | null;
  Plan_End_Date__c: string | null;
  Billing_Phone__c: string | null;
  Billing_Email__c: string | null;
  Billing_Address__c: {
    street?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  } | null;
};

export type PrimaryContactRow = {
  Id: string;
  First_Name__c: string | null;
  Last_Name__c: string | null;
  Email__c: string | null;
  Phone__c: string | null;
};

export type InvoiceRow = {
  Id: string;
  Invoice_ID__c: string | null;
  Date_Issued__c: string | null;
  Subscription_Start_Date__c: string | null;
  Subscription_End_Date__c: string | null;
  Invoice_Amount__c: number | null;
};

export type OrganisationModuleData = {
  org: OrganisationDetailsRow;
  primaryContact: PrimaryContactRow | null;
  invoices: InvoiceRow[];
};

export async function fetchOrganisationModule(): Promise<OrganisationModuleData> {
  const userId = await getUserId();

  const userRes = await soqlQuery<{
    Id: string;
    TSign_Org_Id__c: string | null;
  }>(`SELECT Id, TSign_Org_Id__c FROM User WHERE Id = '${userId}' LIMIT 1`);
  const orgId = userRes.records[0]?.TSign_Org_Id__c;
  if (!orgId) throw new Error('Organisation ID not found on user');

  const orgRes = await soqlQuery<OrganisationDetailsRow>(
    `SELECT Id, Name, Email__c, Phone__c, Legal_Name__c, Business_Type__c,
          Market__c, Address_Latest__c,
          Address__Street__s, Address__City__s, Address__StateCode__s,
          Address__PostalCode__s, Address__CountryCode__s,
          Account_Type__c, Active__c, Interval__c,
          Plan_Start_Date__c, Plan_End_Date__c,
          Billing_Phone__c, Billing_Email__c, Billing_Address__c
   FROM TSign_Organisation__c
   WHERE Id = '${orgId}'
   LIMIT 1`,
  );
  const org = orgRes.records[0];
  if (!org) throw new Error('Organisation not found');

  const contactRes = await soqlQuery<PrimaryContactRow>(
    `SELECT Id, First_Name__c, Last_Name__c, Email__c, Phone__c
     FROM TSign_Org_Contact__c
     WHERE TSign_Organisation__c = '${org.Id}'
     LIMIT 1`,
  );
  const primaryContact = contactRes.records[0] ?? null;

  const invoiceRes = await soqlQuery<InvoiceRow>(
    `SELECT Id, Invoice_ID__c, Date_Issued__c,
            Subscription_Start_Date__c, Subscription_End_Date__c,
            Invoice_Amount__c
     FROM TSign_Subscription__c
     WHERE TSign_Organisation__c = '${org.Id}'
     ORDER BY CreatedDate DESC
     LIMIT 20`,
  );
  const invoices = invoiceRes.records;

  return {
    org,
    primaryContact,
    invoices,
  };
}

function updateAsync(
  objtype: string,
  id: string,
  fields: Record<string, unknown>,
): Promise<any> {
  return new Promise((resolve, reject) => {
    net.update(
      objtype,
      id,
      fields,
      (response: any) => resolve(response),
      (error: any) => reject(error),
    );
  });
}

export async function updateOrganisation(
  orgId: string,
  fields: Record<string, unknown>,
): Promise<any> {
  return updateAsync('TSign_Organisation__c', orgId, fields);
}

import { soqlQuery, getUserId, salesforcePatch } from './salesforceApi';

export type UserRow = {
  Id: string;
  Email: string;
  TSign_Org_Id__c: string | null;
  User_Type__c: string | null;
};

export type StaffRow = {
  Id: string;
  Email__c: string;
  First_Name__c: string | null;
  Last_Name__c: string | null;
  Phone__c: string | null;
  Address__Street__s: string | null;
  Address__City__s: string | null;
  Address__StateCode__s: string | null;
  Address__PostalCode__s: string | null;
  Address__CountryCode__s: string | null;
};

export type OrgRow = {
  Id: string;
  Name: string;
  Account_Type__c: string | null;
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

export type SubscriptionRow = {
  Id: string;
  Invoice_ID__c: string | null;
  Date_Issued__c: string | null;
  Subscription_Start_Date__c: string | null;
  Subscription_End_Date__c: string | null;
  Invoice_Amount__c: number | null;
};

export type ProfileData = {
  user: UserRow;
  staff: StaffRow | null;
  org: OrgRow | null;
  subscription: SubscriptionRow | null;
};

export async function fetchProfile(): Promise<ProfileData> {
  const userId = await getUserId();

  // 1. Current User
  const userRes = await soqlQuery<UserRow>(
    `SELECT Id, Email, TSign_Org_Id__c, User_Type__c
     FROM User
     WHERE Id = '${userId}'
     LIMIT 1`,
  );
  const user = userRes.records[0];
  if (!user) {
    throw new Error('User not found');
  }

  // 2. Staff by email
  const staffRes = await soqlQuery<StaffRow>(
    `SELECT Id, Email__c, First_Name__c, Last_Name__c, Phone__c,
            Address__Street__s, Address__City__s,
            Address__StateCode__s, Address__PostalCode__s,
            Address__CountryCode__s
     FROM TSign_Staff__c
     WHERE Email__c = '${user.Email}'
     LIMIT 1`,
  );
  const staff = staffRes.records[0] ?? null;

  // 3. Organisation by Org Id
  let org: OrgRow | null = null;
  if (user.TSign_Org_Id__c) {
    const orgRes = await soqlQuery<OrgRow>(
      `SELECT Id, Name, Account_Type__c, Plan_Start_Date__c,
              Plan_End_Date__c, Billing_Phone__c, Billing_Email__c,
              Billing_Address__c
       FROM TSign_Organisation__c
       WHERE Id = '${user.TSign_Org_Id__c}'
       LIMIT 1`,
    );
    org = orgRes.records[0] ?? null;
  }

  let subscription: SubscriptionRow | null = null;
  if (org) {
    const subRes = await soqlQuery<SubscriptionRow>(
      `SELECT Id, Invoice_ID__c, Date_Issued__c,
              Subscription_Start_Date__c, Subscription_End_Date__c,
              Invoice_Amount__c
       FROM TSign_Subscription__c
       WHERE TSign_Organisation__c = '${org.Id}'
       ORDER BY CreatedDate DESC
       LIMIT 1`,
    );
    subscription = subRes.records[0] ?? null;
  }

  return {
    user,
    staff,
    org,
    subscription,
  };
}

export type StaffUpdatePayload = {
  First_Name__c?: string;
  Last_Name__c?: string;
  Phone__c?: string;
  Address__Street__s?: string;
  Address__City__s?: string;
  Address__StateCode__s?: string;
  Address__PostalCode__s?: string;
  Address__CountryCode__s?: string;
};

export async function updateStaffProfile(
  payload: StaffUpdatePayload,
): Promise<void> {
  const userId = await getUserId();

  const userRes = await soqlQuery<UserRow>(
    `SELECT Id, Email FROM User WHERE Id = '${userId}' LIMIT 1`,
  );
  const user = userRes.records[0];
  if (!user) throw new Error('User not found');

  const staffRes = await soqlQuery<StaffRow>(
    `SELECT Id FROM TSign_Staff__c WHERE Email__c = '${user.Email}' LIMIT 1`,
  );
  const staff = staffRes.records[0];
  if (!staff) throw new Error('Staff record not found');

  // Call the new signature
  await salesforcePatch('TSign_Staff__c', staff.Id, payload);
}

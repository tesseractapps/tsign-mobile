import { net } from 'react-native-force';

function queryAsync<T = any>(soql: string): Promise<T> {
  return new Promise((resolve, reject) => {
    net.query(
      soql,
      (response: T) => resolve(response),
      (error: any) => reject(error),
    );
  });
}

export interface FacilityRecord {
  Id: string;
  Name: string;
  Phone__c?: string | null;
  Email__c?: string | null;
  Address__c?: string | null;
  CreatedById?: string | null;
  CreatedDate?: string | null;
  CreatedBy?: { Name?: string } | null;
}

export async function fetchFacilitiesByOrg(
  orgId: string,
): Promise<FacilityRecord[]> {
  const soql = `
    SELECT Id, Name, Phone__c, Email__c, Address__c,
           CreatedById, CreatedDate, CreatedBy.Name
    FROM TSign_Facility__c
    WHERE TSign_Organisation__c = '${orgId}'
    ORDER BY CreatedDate DESC
  `;
  const response: any = await queryAsync(soql);
  return response.records ?? [];
}

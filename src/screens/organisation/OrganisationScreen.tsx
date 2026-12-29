// import React from 'react';
// import {
//   View,
//   ScrollView,
//   StyleSheet,
//   ActivityIndicator,
//   Text,
// } from 'react-native';
// import { useQuery } from '@tanstack/react-query';
// import { fetchOrganisationModule } from '../../services/organisationServices';
// import { SectionCard, DetailRow } from '../../components/ProfileUI';

// export default function OrganisationScreen(): React.JSX.Element {
//   const { data, isLoading, error } = useQuery({
//     queryKey: ['myOrganisation'],
//     queryFn: fetchOrganisationModule,
//     staleTime: 5 * 60 * 1000,
//   });

//   if (isLoading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" />
//       </View>
//     );
//   }

//   if (error || !data) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.error}>
//           {error ? JSON.stringify(error) : 'No organisation data'}
//         </Text>
//       </View>
//     );
//   }

//   const { org, primaryContact, invoices } = data;

//   const primaryContactName = primaryContact
//     ? [primaryContact.First_Name__c, primaryContact.Last_Name__c]
//         .filter(Boolean)
//         .join(' ')
//     : null;

//   const billingAddress = org.Billing_Address__c
//     ? [
//         org.Billing_Address__c.street,
//         org.Billing_Address__c.city,
//         org.Billing_Address__c.state,
//         org.Billing_Address__c.postalCode,
//         org.Billing_Address__c.country,
//       ]
//         .filter(Boolean)
//         .join(', ')
//     : null;

//   return (
//     <ScrollView
//       style={styles.screen}
//       contentContainerStyle={styles.container}
//       showsVerticalScrollIndicator={false}
//     >
//       <SectionCard title="Organisation Details">
//         <DetailRow label="Email :" value={org.Email__c} />
//         <DetailRow label="Phone :" value={org.Phone__c} />
//         <DetailRow
//           label="Legal Organisation Name :"
//           value={org.Legal_Name__c}
//         />
//         <DetailRow label="Business Type :" value={org.Business_Type__c} />
//         <DetailRow label="Market :" value={org.Market__c} />

//         <DetailRow label="Address :" value={org.Address_Latest__c} />
//       </SectionCard>

//       <SectionCard title="Primary Contact">
//         {/* <DetailRow label="Name :" value={primaryContactName} /> */}
//         <DetailRow label="First Name :" value={primaryContact?.First_Name__c} />
//         <DetailRow label="Last Name :" value={primaryContact?.Last_Name__c} />
//         {/* <DetailRow label="Full Name :" value={primaryContactName} /> */}
//         <DetailRow label="Email :" value={primaryContact?.Email__c} />
//         <DetailRow label="Phone :" value={primaryContact?.Phone__c} />
//       </SectionCard>

//       <SectionCard title="Subscription">
//         <DetailRow label="Account Type :" value={org.Account_Type__c} />
//         <DetailRow
//           label="Active :"
//           value={org.Active__c == null ? null : org.Active__c ? 'Yes' : 'No'}
//         />
//         <DetailRow label="Start Date :" value={org.Plan_Start_Date__c} />
//         <DetailRow label="End Date:" value={org.Plan_End_Date__c} />
//         <DetailRow label="Billing Frequency :" value={org.Interval__c} />
//       </SectionCard>

//       <SectionCard title="Billing Information">
//         <DetailRow label="Phone :" value={org.Billing_Phone__c} />
//         <DetailRow label="Email :" value={org.Billing_Email__c} />
//         <DetailRow label="Address :" value={billingAddress} />
//       </SectionCard>

//       <SectionCard title="Payment History & Invoice">
//         {invoices.length === 0 ? (
//           <Text style={styles.emptyText}>No invoices found</Text>
//         ) : (
//           invoices.map((inv, index) => (
//             <View key={inv.Id} style={styles.invoiceBlock}>
//               <Text style={styles.invoiceHeader}>Invoice #{index + 1}</Text>
//               <DetailRow label="Invoice ID :" value={inv.Invoice_ID__c} />
//               <DetailRow label="Issued Date :" value={inv.Date_Issued__c} />
//               <DetailRow
//                 label="Start Date :"
//                 value={inv.Subscription_Start_Date__c}
//               />
//               <DetailRow
//                 label="End Date :"
//                 value={inv.Subscription_End_Date__c}
//               />
//               <DetailRow
//                 label="Amount :"
//                 value={
//                   inv.Invoice_Amount__c != null
//                     ? String(inv.Invoice_Amount__c)
//                     : null
//                 }
//               />
//               {index < invoices.length - 1 && <View style={styles.divider} />}
//             </View>
//           ))
//         )}
//       </SectionCard>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: '#F5F7FA' },
//   container: { padding: 20, paddingBottom: 40 },
//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#F5F7FA',
//   },
//   error: { color: 'red', padding: 20, textAlign: 'center' },
//   emptyText: { color: '#8A8F98', fontSize: 14 },
//   invoiceBlock: { marginBottom: 8 },
//   invoiceHeader: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#1A1A1A',
//     marginBottom: 6,
//   },
//   divider: {
//     height: 1,
//     backgroundColor: '#EEF0F4',
//     marginVertical: 12,
//   },
// });

import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Text,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { fetchOrganisationModule } from '../../services/organisationServices';
import {
  ProfileHeader,
  SectionCard,
  DetailRow,
  MenuCard,
} from '../../components/ProfileUI';
import type { RootStackParamList } from '../../types/navigation';

export default function OrganisationScreen(): React.JSX.Element {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const { data, isLoading, error } = useQuery({
    queryKey: ['myOrganisation'],
    queryFn: fetchOrganisationModule,
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>
          {error ? JSON.stringify(error) : 'No organisation data'}
        </Text>
      </View>
    );
  }

  const { org } = data;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <SectionCard
        title="General Details"
        onEditPress={() =>
          navigation.navigate('EditOrganisation', {
            orgId: org.Id ?? '',
            email: org.Email__c ?? '',
            phone: org.Phone__c ?? '',
            legalName: org.Legal_Name__c ?? '',
            businessType: org.Business_Type__c ?? '',
            market: org.Market__c ?? '',
            street: org.Address__Street__s ?? '',
            city: org.Address__City__s ?? '',
            state: org.Address__StateCode__s ?? '',
            postalCode: org.Address__PostalCode__s ?? '',
            country: org.Address__CountryCode__s ?? '',
          })
        }
      >
        <DetailRow label="Email :" value={org.Email__c} />
        <DetailRow label="Phone :" value={org.Phone__c} />
        <DetailRow
          label="Legal Organisation Name :"
          value={org.Legal_Name__c}
        />
        <DetailRow label="Business Type :" value={org.Business_Type__c} />
        <DetailRow label="Market :" value={org.Market__c} />
        <DetailRow label="Address :" value={org.Address_Latest__c} />
      </SectionCard>

      <MenuCard
        title="Subscription & Billing Details"
        onPress={() => navigation.navigate('OrgSubscriptionBilling')}
      />
      <MenuCard
        title="Payment History & Invoice"
        onPress={() => navigation.navigate('OrgPaymentHistory')}
      />
      <MenuCard
        title="Facilities"
        onPress={() => navigation.navigate('FacilityList')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 20, paddingBottom: 40 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },
  error: { color: 'red', padding: 20, textAlign: 'center' },
});

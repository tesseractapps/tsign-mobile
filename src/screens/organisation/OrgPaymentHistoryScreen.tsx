import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Text,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { fetchOrganisationModule } from '../../services/organisationServices';
import { SectionCard, DetailRow } from '../../components/ProfileUI';

export default function OrgPaymentHistoryScreen(): React.JSX.Element {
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
          {error ? JSON.stringify(error) : 'No data'}
        </Text>
      </View>
    );
  }

  const { invoices } = data;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <SectionCard title="Payment History & Invoice">
        {invoices.length === 0 ? (
          <Text style={styles.emptyText}>No invoices found</Text>
        ) : (
          invoices.map((inv: any, index: number) => (
            <View key={inv.Id} style={styles.invoiceBlock}>
              {/* <Text style={styles.invoiceHeader}>Invoice #{index + 1}</Text> */}
              <DetailRow label="Invoice ID :" value={inv.Invoice_ID__c} />
              <DetailRow label="Issued Date :" value={inv.Date_Issued__c} />
              <DetailRow
                label="Start Date :"
                value={inv.Subscription_Start_Date__c}
              />
              <DetailRow
                label="End Date :"
                value={inv.Subscription_End_Date__c}
              />
              <DetailRow
                label="Amount :"
                value={
                  inv.Invoice_Amount__c != null
                    ? String(inv.Invoice_Amount__c)
                    : null
                }
              />
              {index < invoices.length - 1 && <View style={styles.divider} />}
            </View>
          ))
        )}
      </SectionCard>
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
  emptyText: { color: '#8A8F98', fontSize: 14 },
  invoiceBlock: { marginBottom: 8 },
  invoiceHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEF0F4',
    marginVertical: 12,
  },
});

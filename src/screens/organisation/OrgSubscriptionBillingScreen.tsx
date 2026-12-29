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

export default function OrgSubscriptionBillingScreen(): React.JSX.Element {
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

  const { org } = data;

  const billingAddress = org.Billing_Address__c
    ? [
        org.Billing_Address__c.street,
        org.Billing_Address__c.city,
        org.Billing_Address__c.state,
        org.Billing_Address__c.postalCode,
        org.Billing_Address__c.country,
      ]
        .filter(Boolean)
        .join(', ')
    : null;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <SectionCard title="Subscription & Billing">
        <DetailRow label="Account Type :" value={org.Account_Type__c} />
        <DetailRow
          label="Active :"
          value={org.Active__c == null ? null : org.Active__c ? 'Yes' : 'No'}
        />
        <DetailRow label="Start Date :" value={org.Plan_Start_Date__c} />
        <DetailRow label="End Date :" value={org.Plan_End_Date__c} />
        <DetailRow label="Billing Frequency :" value={org.Interval__c} />
        <DetailRow label="Billing Phone :" value={org.Billing_Phone__c} />
        <DetailRow label="Billing Email :" value={org.Billing_Email__c} />
        <DetailRow label="Billing Address :" value={billingAddress} />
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
});

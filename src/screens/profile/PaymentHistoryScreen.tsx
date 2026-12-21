import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Text,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { fetchProfile } from '../../services/profileService';
import { SectionCard, DetailRow } from '../../components/ProfileUI';

export default function PaymentHistoryScreen(): React.JSX.Element {
  const { data, isLoading, error } = useQuery({
    queryKey: ['myProfile'],
    queryFn: fetchProfile,
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  if (error || !data)
    return (
      <View style={styles.center}>
        <Text style={styles.error}>
          {error ? JSON.stringify(error) : 'No data'}
        </Text>
      </View>
    );

  const { subscription } = data;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <SectionCard title="Payment History & Invoice">
        <DetailRow label="Invoice No. :" value={subscription?.Invoice_ID__c} />
        <DetailRow label="Issued Date :" value={subscription?.Date_Issued__c} />
        <DetailRow
          label="Start Date :"
          value={subscription?.Subscription_Start_Date__c}
        />
        <DetailRow
          label="End Date :"
          value={subscription?.Subscription_End_Date__c}
        />
        <DetailRow
          label="Amount :"
          value={
            subscription?.Invoice_Amount__c != null
              ? String(subscription.Invoice_Amount__c)
              : null
          }
        />
      </SectionCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 20 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },
  error: { color: 'red', padding: 20 },
});

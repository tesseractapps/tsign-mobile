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
import {
  ProfileHeader,
  SectionCard,
  DetailRow,
  MenuCard,
} from '../../components/ProfileUI';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../types/navigation';

export default function ProfileScreen(): React.JSX.Element {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data, isLoading, error } = useQuery({
    queryKey: ['myProfile'],
    queryFn: fetchProfile,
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
          {error ? JSON.stringify(error) : 'No profile data'}
        </Text>
      </View>
    );
  }

  const { user, staff, org } = data;

  const fullName =
    [staff?.First_Name__c, staff?.Last_Name__c].filter(Boolean).join(' ') ||
    'John Doe';

  const address = staff
    ? [
        staff.Address__Street__s,
        staff.Address__City__s,
        staff.Address__StateCode__s,
        staff.Address__PostalCode__s,
      ]
        .filter(Boolean)
        .join(', ')
    : '';

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <ProfileHeader name={fullName} verified={true} />

      {/* <SectionCard title="General Details">
        <DetailRow label="First Name :" value={staff?.First_Name__c} />
        <DetailRow label="Last Name :" value={staff?.Last_Name__c} />
        <DetailRow label="Contact No. :" value={staff?.Phone__c} />
        <DetailRow label="Email ID :" value={user.Email} />
        <DetailRow label="Address :" value={address} />
        <DetailRow label="Country :" value={staff?.Address__CountryCode__s} />
      </SectionCard> */}
      <SectionCard
        title="General Details"
        onEditPress={() =>
          navigation.navigate('EditProfile', {
            firstName: staff?.First_Name__c ?? '',
            lastName: staff?.Last_Name__c ?? '',
            email: user.Email ?? '',
            phone: staff?.Phone__c ?? '',
            street: staff?.Address__Street__s ?? '',
            city: staff?.Address__City__s ?? '',
            state: staff?.Address__StateCode__s ?? '',
            postalCode: staff?.Address__PostalCode__s ?? '',
            country: staff?.Address__CountryCode__s ?? '',
          })
        }
      >
        <DetailRow label="First Name :" value={staff?.First_Name__c} />
        <DetailRow label="Last Name :" value={staff?.Last_Name__c} />
        <DetailRow label="Contact No. :" value={staff?.Phone__c} />
        <DetailRow label="Email ID :" value={user.Email} />
        <DetailRow label="Address :" value={address} />
        <DetailRow label="Country :" value={staff?.Address__CountryCode__s} />
      </SectionCard>
      <MenuCard
        title="Subscription & Billing Details"
        onPress={() => navigation.navigate('SubscriptionDetails')}
      />
      {/* <MenuCard
        title="Billing Information"
        onPress={() => navigation.navigate('BillingInformation')}
      /> */}
      <MenuCard
        title="Payment History & Invoice"
        onPress={() => navigation.navigate('PaymentHistory')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },
  error: {
    color: 'red',
    padding: 20,
  },
});

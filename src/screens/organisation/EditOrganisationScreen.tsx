import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { RootStackParamList } from '../../types/navigation';
import { updateOrganisation } from '../../services/organisationServices';
import AddressForm from '../../components/address/AddressForm';
import type { AddressData } from '../../components/address/addressTypes';
import { GOOGLE_API_KEY } from '../../../src/config/google';

type EditOrgRoute = RouteProp<RootStackParamList, 'EditOrganisation'>;

export default function EditOrganisationScreen(): React.JSX.Element {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<EditOrgRoute>();
  const queryClient = useQueryClient();

  const p = route.params;

  const [email, setEmail] = useState(p.email);
  const [phone, setPhone] = useState(p.phone);
  const [legalName, setLegalName] = useState(p.legalName);
  const [businessType, setBusinessType] = useState(p.businessType);
  const [market, setMarket] = useState(p.market);

  // Organisation address (individual fields → formula recalculates automatically)
  const [address, setAddress] = useState<AddressData>({
    street: p.street ?? '',
    city: p.city ?? '',
    state: p.state ?? '',
    postalCode: p.postalCode ?? '',
    country: p.country ?? '',
  });

  const mutation = useMutation({
    mutationFn: ({
      id,
      fields,
    }: {
      id: string;
      fields: Record<string, unknown>;
    }) => updateOrganisation(id, fields),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myOrganisation'] });
      Alert.alert('Success', 'Organisation updated successfully', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    },
    onError: (err: any) => {
      Alert.alert('Error', err?.message ?? 'Failed to update organisation');
    },
  });

  const handleSave = () => {
    if (!p.orgId) {
      Alert.alert('Error', 'Organisation ID missing');
      return;
    }
    mutation.mutate({
      id: p.orgId,
      fields: {
        Email__c: email,
        Phone__c: phone,
        Legal_Name__c: legalName,
        Business_Type__c: businessType,
        Market__c: market,
        // Organisation address — individual fields (Address_Latest__c is formula, not written)
        Address__Street__s: address.street,
        Address__City__s: address.city,
        Address__StateCode__s: address.state,
        Address__PostalCode__s: address.postalCode,
        Address__CountryCode__s: address.country,
        // Billing_Phone__c / Billing_Email__c only if you actually want to edit them
        // Billing_Phone__c: billingPhone,
        // Billing_Email__c: billingEmail,
      },
    });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      nestedScrollEnabled
    >
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Organisation Details</Text>
        <EditableField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter email"
        />
        <EditableField
          label="Phone"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholder="Enter phone"
        />
        <EditableField
          label="Legal Organisation Name"
          value={legalName}
          onChangeText={setLegalName}
          placeholder="Enter legal name"
        />
        <EditableField
          label="Business Type"
          value={businessType}
          onChangeText={setBusinessType}
          placeholder="Enter business type"
        />
        <EditableField
          label="Market"
          value={market}
          onChangeText={setMarket}
          placeholder="Enter market"
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Address</Text>

        <AddressForm
          value={address}
          onChange={setAddress}
          googleApiKey={GOOGLE_API_KEY}
        />
      </View>

      <TouchableOpacity
        style={[
          styles.saveButton,
          mutation.isPending && styles.saveButtonDisabled,
        ]}
        onPress={handleSave}
        disabled={mutation.isPending}
        activeOpacity={0.8}
      >
        {mutation.isPending ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.saveButtonText}>Save Changes</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

function EditableField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'phone-pad' | 'number-pad';
}) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#B0B0B0"
        keyboardType={keyboardType ?? 'default'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 20, paddingBottom: 40 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0C78BA',
    marginBottom: 16,
  },
  fieldRow: { marginBottom: 14 },
  fieldLabel: { fontSize: 14, color: '#8F8F8F', marginBottom: 6 },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#EEF0F4',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#000000',
  },
  saveButton: {
    backgroundColor: '#0C78BA',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonDisabled: { opacity: 0.6 },
  saveButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});

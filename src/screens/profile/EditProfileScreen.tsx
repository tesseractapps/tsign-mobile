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
import { updateStaffProfile } from '../../services/profileService';

type EditProfileRoute = RouteProp<RootStackParamList, 'EditProfile'>;

export default function EditProfileScreen(): React.JSX.Element {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<EditProfileRoute>();
  const queryClient = useQueryClient();

  const {
    firstName: initialFirstName,
    lastName: initialLastName,
    email,
    phone: initialPhone,
    street: initialStreet,
    city: initialCity,
    state: initialState,
    postalCode: initialPostalCode,
    country: initialCountry,
  } = route.params;

  const [firstName, setFirstName] = useState(initialFirstName);
  const [lastName, setLastName] = useState(initialLastName);
  const [phone, setPhone] = useState(initialPhone);
  const [street, setStreet] = useState(initialStreet);
  const [city, setCity] = useState(initialCity);
  const [stateCode, setStateCode] = useState(initialState);
  const [postalCode, setPostalCode] = useState(initialPostalCode);
  const [country, setCountry] = useState(initialCountry);

  const mutation = useMutation({
    mutationFn: updateStaffProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myProfile'] });
      Alert.alert('Success', 'Profile updated successfully', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    },
    onError: (err: any) => {
      Alert.alert('Error', err?.message ?? 'Failed to update profile');
    },
  });

  const handleSave = () => {
    mutation.mutate({
      First_Name__c: firstName,
      Last_Name__c: lastName,
      Phone__c: phone,
      Address__Street__s: street,
      Address__City__s: city,
      Address__StateCode__s: stateCode,
      Address__PostalCode__s: postalCode,
      Address__CountryCode__s: country,
    });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <Text style={styles.cardTitle}>General Details</Text>

        {/* Editable name fields */}
        <EditableField
          label="First Name"
          value={firstName}
          onChangeText={setFirstName}
          placeholder="Enter first name"
        />
        <EditableField
          label="Last Name"
          value={lastName}
          onChangeText={setLastName}
          placeholder="Enter last name"
        />

        {/* Non-editable email */}
        <ReadOnlyField label="Email ID" value={email} />

        {/* Editable contact + address */}
        <EditableField
          label="Contact No."
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholder="Enter contact number"
        />
        <EditableField
          label="Street"
          value={street}
          onChangeText={setStreet}
          placeholder="Enter street address"
        />
        <EditableField
          label="City"
          value={city}
          onChangeText={setCity}
          placeholder="Enter city"
        />
        <EditableField
          label="State"
          value={stateCode}
          onChangeText={setStateCode}
          placeholder="Enter state"
        />
        <EditableField
          label="Postal Code"
          value={postalCode}
          onChangeText={setPostalCode}
          keyboardType="number-pad"
          placeholder="Enter postal code"
        />
        <EditableField
          label="Country"
          value={country}
          onChangeText={setCountry}
          placeholder="Enter country"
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

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.readOnlyBox}>
        <Text style={styles.readOnlyText}>{value || '—'}</Text>
      </View>
    </View>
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
  screen: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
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
  fieldRow: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 14,
    color: '#8F8F8F',
    marginBottom: 6,
  },
  readOnlyBox: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  readOnlyText: {
    fontSize: 16,
    color: '#666C8E',
  },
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
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

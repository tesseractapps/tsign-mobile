import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import Dropdown from './Dropdown';
import { countryOptions } from './addressData';
import { getProvinceOptions, getStateFieldMode } from './addressUtils';
import type { AddressData, AddressFormProps } from './addressTypes';
import { GOOGLE_API_KEY } from '../../../src/config/google';

export default function AddressForm({
  value,
  onChange,
  editable = true,
  googleApiKey = GOOGLE_API_KEY,
}: AddressFormProps): React.JSX.Element {
  const provinceOptions = getProvinceOptions(value.country);
  const stateMode = getStateFieldMode(value.country);

  const update = (patch: Partial<AddressData>) => {
    onChange({ ...value, ...patch });
  };

  const handleCountryChange = (countryCode: string) => {
    // Only state resets on country change
    update({ country: countryCode, state: '' });
  };

  const handleAddressSelect = (data: any, details: any = null) => {
    if (!details?.address_components) return;

    const comp: Record<string, { long: string; short: string }> = {};
    details.address_components.forEach((c: any) => {
      c.types.forEach((type: string) => {
        comp[type] = { long: c.long_name, short: c.short_name };
      });
    });

    const street = [comp.street_number?.long, comp.route?.long]
      .filter(Boolean)
      .join(' ');

    update({
      street: street || value.street,
      city: comp.locality?.long ?? value.city,
      state: comp.administrative_area_level_1?.short ?? '',
      postalCode: comp.postal_code?.long ?? value.postalCode,
      country: comp.country?.short ?? value.country,
    });
  };

  if (!editable) {
    return (
      <View>
        <ReadOnly label="Street" value={value.street} />
        <ReadOnly label="City" value={value.city} />
        <ReadOnly
          label="State"
          value={
            stateMode === 'dropdown'
              ? provinceOptions.find(o => o.value === value.state)?.label ||
                value.state
              : value.state
          }
        />
        <ReadOnly label="Postal Code" value={value.postalCode} />
        <ReadOnly
          label="Country"
          value={
            countryOptions.find(o => o.value === value.country)?.label ||
            value.country
          }
        />
      </View>
    );
  }

  return (
    <View>
      <Text style={styles.fieldLabel}>Search Address</Text>
      <GooglePlacesAutocomplete
        placeholder="Search address..."
        fetchDetails={true}
        disableScroll={true}
        keyboardShouldPersistTaps="handled"
        onPress={handleAddressSelect}
        query={{
          key: googleApiKey,
          language: 'en',
          types: 'address',
        }}
        styles={{
          container: { flex: 0, marginBottom: 14 },
          textInput: styles.input,
        }}
      />

      <Dropdown
        label="Country"
        value={value.country}
        options={countryOptions}
        placeholder="Select country"
        onChange={handleCountryChange}
      />

      {stateMode === 'dropdown' ? (
        <Dropdown
          label="State"
          value={value.state}
          options={provinceOptions}
          placeholder="Select state"
          disabled={!value.country}
          onChange={state => update({ state })}
        />
      ) : (
        <Field
          label="State"
          value={value.state}
          onChangeText={state => update({ state })}
          placeholder="Enter state"
        />
      )}

      <Field
        label="Street"
        value={value.street}
        onChangeText={street => update({ street })}
        placeholder="Enter street address"
      />
      <Field
        label="City"
        value={value.city}
        onChangeText={city => update({ city })}
        placeholder="Enter city"
      />
      <Field
        label="Postal Code"
        value={value.postalCode}
        onChangeText={postalCode => update({ postalCode })}
        placeholder="Enter postal code"
        keyboardType="number-pad"
      />
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'number-pad';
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

function ReadOnly({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.readOnlyBox}>
        <Text style={styles.readOnlyText}>{value || '—'}</Text>
      </View>
    </View>
  );
}

// Keep these in sync with EditProfileScreen styles
const styles = {
  fieldRow: { marginBottom: 14 } as const,
  fieldLabel: { fontSize: 14, color: '#8F8F8F', marginBottom: 6 } as const,
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#EEF0F4',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#000000',
  } as const,
  readOnlyBox: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  } as const,
  readOnlyText: { fontSize: 16, color: '#666C8E' } as const,
};

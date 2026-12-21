export interface DropdownOption {
  label: string;
  value: string;
}

export interface AddressData {
  country: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface AddressFormProps {
  value: AddressData;
  onChange: (address: AddressData) => void;
  editable?: boolean;
  googleApiKey: string;
}

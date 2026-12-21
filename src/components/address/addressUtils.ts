import { countryOptions, countryProvinceMap } from './addressData';

export const getProvinceOptions = (countryCode: string) => {
  return countryProvinceMap[countryCode] || [];
};

export const getCountryLabel = (countryCode: string) => {
  return countryOptions.find(item => item.value === countryCode)?.label || '';
};

export const getProvinceLabel = (countryCode: string, stateCode: string) => {
  return (
    getProvinceOptions(countryCode).find(item => item.value === stateCode)
      ?.label || ''
  );
};

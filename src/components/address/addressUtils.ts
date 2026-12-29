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

/**
 * 'dropdown' when the country has a known province list,
 * 'text' otherwise (e.g. SG, or an unknown country from Google).
 */
export const getStateFieldMode = (countryCode: string): 'dropdown' | 'text' => {
  return getProvinceOptions(countryCode).length > 0 ? 'dropdown' : 'text';
};

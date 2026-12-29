import React, { useState } from 'react';
import {
  Pressable,
  FlatList,
  Text,
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import type { DropdownOption } from './addressTypes';

interface Props {
  label: string;
  value: string;
  options: DropdownOption[];
  placeholder?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}

export default function Dropdown({
  label,
  value,
  options,
  placeholder = 'Select',
  disabled = false,
  onChange,
}: Props): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const selected = options.find(o => o.value === value);

  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>

      <Pressable
        style={[styles.input, disabled && styles.inputDisabled]}
        onPress={() => !disabled && setOpen(prev => !prev)}
        disabled={disabled}
      >
        <Text style={selected ? styles.selectedText : styles.placeholderText}>
          {selected?.label ?? placeholder}
        </Text>
        <ChevronDown size={18} color="#8F8F8F" />
      </Pressable>

      {/* {open && (
        <View style={styles.dropdownList}>
          <FlatList
            data={options}
            keyExtractor={o => o.value}
            nestedScrollEnabled
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <Pressable
                style={styles.optionRow}
                onPress={() => {
                  onChange(item.value);
                  setOpen(false);
                }}
              >
                <Text
                  style={[
                    styles.optionText,
                    item.value === value && styles.optionTextSelected,
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            )}
          />
        </View>
      )} */}

      {open && (
        <View style={styles.dropdownList}>
          <ScrollView nestedScrollEnabled keyboardShouldPersistTaps="handled">
            {options.map(item => (
              <Pressable
                key={item.value}
                style={styles.optionRow}
                onPress={() => {
                  onChange(item.value);
                  setOpen(false);
                }}
              >
                <Text
                  style={[
                    styles.optionText,
                    item.value === value && styles.optionTextSelected,
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fieldRow: { marginBottom: 14 },
  fieldLabel: { fontSize: 14, color: '#8F8F8F', marginBottom: 6 },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#EEF0F4',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  inputDisabled: { opacity: 0.5 },
  selectedText: { fontSize: 16, color: '#000000' },
  placeholderText: { fontSize: 16, color: '#B0B0B0' },
  dropdownList: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#EEF0F4',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    maxHeight: 200,
  },
  optionRow: { paddingHorizontal: 12, paddingVertical: 12 },
  optionText: { fontSize: 16, color: '#000000' },
  optionTextSelected: { color: '#0C78BA', fontWeight: '600' },
});

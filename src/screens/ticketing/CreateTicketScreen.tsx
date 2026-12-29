import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {
  fetchDropdownOptions,
  createTicket,
} from '../../services/ticketingService';
import { TicketFormData, DropdownOptions } from '../../types/ticketing';

const formatDate = (d: Date): string => {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
};

export default function CreateTicketScreen() {
  const navigation = useNavigation<any>();

  const [form, setForm] = useState<TicketFormData>({
    organisationName: '',
    submittedBy: 'self',
    contactNumber: '',
    date: formatDate(new Date()),
    priority: '',
    module: '',
    category: '',
    platform: '',
    status: 'Open',
    subject: '',
    description: '',
  });

  const [options, setOptions] = useState<DropdownOptions>({
    priority: [],
    module: [],
    category: [],
    platform: [],
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    fetchDropdownOptions()
      .then(setOptions)
      .catch(() => Alert.alert('Error', 'Failed to load dropdown data'))
      .finally(() => setLoading(false));
  }, []);

  const update = (key: keyof TicketFormData, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleConfirmDate = (date: Date) => {
    setShowDatePicker(false);
    update('date', formatDate(date));
  };

  const handleSubmit = async () => {
    if (!form.organisationName || !form.subject) {
      Alert.alert('Validation', 'Organisation Name and Subject are required');
      return;
    }
    setSubmitting(true);
    try {
      await createTicket({
        Organisation_Name__c: form.organisationName,
        Submitted_By__c: form.submittedBy === 'self' ? 'Self' : 'On Behalf',
        Contact_Number__c: form.contactNumber,
        Date__c: form.date,
        Priority__c: form.priority,
        Module__c: form.module,
        Category__c: form.category,
        Platform__c: form.platform,
        Status__c: form.status,
        Subject__c: form.subject,
        Description__c: form.description,
      });
      Alert.alert('Success', 'Ticket created', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Creation failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Organisation Name */}
        <Text style={styles.label}>Organisation Name *</Text>
        <TextInput
          style={styles.input}
          value={form.organisationName}
          onChangeText={v => update('organisationName', v)}
          placeholder="Enter organisation"
        />

        {/* Submitted By */}
        <Text style={styles.label}>Submitted By</Text>
        <View style={styles.dropdownRow}>
          {(['self', 'on_behalf'] as const).map(opt => (
            <TouchableOpacity
              key={opt}
              style={[
                styles.optionBtn,
                form.submittedBy === opt && styles.optionActive,
              ]}
              onPress={() => update('submittedBy', opt)}
            >
              <Text
                style={[
                  styles.optionText,
                  form.submittedBy === opt && styles.optionTextActive,
                ]}
              >
                {opt === 'self' ? 'Self' : 'On Behalf'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Contact Number */}
        <Text style={styles.label}>Contact Number</Text>
        <TextInput
          style={styles.input}
          value={form.contactNumber}
          onChangeText={v => update('contactNumber', v)}
          keyboardType="phone-pad"
          placeholder="Enter contact number"
        />

        {/* Date */}
        <Text style={styles.label}>Date</Text>
        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.dateText}>{form.date}</Text>
        </TouchableOpacity>

        <DateTimePickerModal
          isVisible={showDatePicker}
          mode="date"
          date={new Date()}
          onConfirm={handleConfirmDate}
          onCancel={() => setShowDatePicker(false)}
        />

        {/* Priority */}
        <Dropdown
          label="Priority"
          options={options.priority}
          selected={form.priority}
          onSelect={v => update('priority', v)}
        />

        {/* Module */}
        <Dropdown
          label="Module"
          options={options.module}
          selected={form.module}
          onSelect={v => update('module', v)}
        />

        {/* Category */}
        <Dropdown
          label="Category"
          options={options.category}
          selected={form.category}
          onSelect={v => update('category', v)}
        />

        {/* Platform */}
        <Dropdown
          label="Platform"
          options={options.platform}
          selected={form.platform}
          onSelect={v => update('platform', v)}
        />

        {/* Status */}
        <Text style={styles.label}>Status</Text>
        <View style={styles.input}>
          <Text style={styles.dateText}>{form.status}</Text>
        </View>

        {/* Subject */}
        <Text style={styles.label}>Subject *</Text>
        <TextInput
          style={styles.input}
          value={form.subject}
          onChangeText={v => update('subject', v)}
          placeholder="Enter subject"
        />

        {/* Description */}
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={form.description}
          onChangeText={v => update('description', v)}
          multiline
          numberOfLines={4}
          placeholder="Enter description"
          textAlignVertical="top"
        />
      </ScrollView>

      {/* Fixed bottom buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.submitBtn, submitting && { opacity: 0.6 }]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.submitText}>
            {submitting ? 'Submitting...' : 'Submit'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Dropdown({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: string[];
  selected: string;
  onSelect: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.input} onPress={() => setOpen(!open)}>
        <Text style={selected ? styles.dateText : styles.placeholder}>
          {selected || `Select ${label}`}
        </Text>
        <Text style={styles.arrow}>{open ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {open && (
        <View style={styles.dropdownList}>
          {options.length === 0 ? (
            <Text style={styles.placeholder}>No data</Text>
          ) : (
            options.map(opt => (
              <TouchableOpacity
                key={opt}
                style={styles.dropdownItem}
                onPress={() => {
                  onSelect(opt);
                  setOpen(false);
                }}
              >
                <Text style={styles.dropdownItemText}>{opt}</Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#fff' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 100 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 14,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  dateText: { fontSize: 15, color: '#333' },
  placeholder: { fontSize: 15, color: '#999' },
  arrow: { fontSize: 12, color: '#999' },
  dropdownRow: { flexDirection: 'row', gap: 10 },
  optionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  optionActive: { backgroundColor: '#0176D3', borderColor: '#0176D3' },
  optionText: { fontSize: 15, color: '#333' },
  optionTextActive: { color: '#fff', fontWeight: '600' },
  dropdownList: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginTop: 4,
    backgroundColor: '#fff',
    maxHeight: 200,
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownItemText: { fontSize: 15, color: '#333' },
  footer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  cancelText: { fontSize: 16, color: '#666' },
  submitBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#0176D3',
    alignItems: 'center',
  },
  submitText: { fontSize: 16, color: '#fff', fontWeight: '600' },
});

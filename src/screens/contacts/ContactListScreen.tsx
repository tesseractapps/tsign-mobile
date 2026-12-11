import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { soqlQuery } from '../../services/salesforceApi';
import { toErrorMessage } from '../../services/authService';
import { colors } from '../../theme/colors';
import type { ContactRecord } from '../../types/salesforce';

// SOQL query - customize fields, object, filters or limit here
const CONTACTS_SOQL = 'SELECT Id, Name FROM Contact ORDER BY Name LIMIT 100';

export default function ContactListScreen(): React.JSX.Element {
  const { data, isPending, isError, error, refetch, isRefetching } = useQuery({
    queryKey: ['contacts'],
    queryFn: () => soqlQuery<ContactRecord>(CONTACTS_SOQL),
    select: response => response.records ?? [],
  });

  const renderContactItem = ({ item }: { item: ContactRecord }) => {
    const name = item.Name || 'Unknown';
    const initial = name.charAt(0).toUpperCase();

    return (
      <TouchableOpacity
        style={styles.contactItem}
        activeOpacity={0.7}
        onPress={() => console.log('Contact selected:', item.Id)}
      >
        <View style={styles.contactAvatar}>
          <Text style={styles.contactInitial}>{initial}</Text>
        </View>
        <View style={styles.contactDetails}>
          <Text style={styles.contactName} numberOfLines={1}>
            {name}
          </Text>
          <Text style={styles.contactId} numberOfLines={1}>
            {item.Id}
          </Text>
        </View>
        <Text style={styles.contactChevron}>›</Text>
      </TouchableOpacity>
    );
  };

  if (isPending) {
    return (
      <View style={styles.centerContent}>
        <ActivityIndicator size="large" color={colors.sfBlue} />
        <Text style={styles.loadingText}>Loading contacts...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centerContent}>
        <Text style={styles.errorText}>
          Failed to fetch contacts: {toErrorMessage(error)}
        </Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryText}>Try again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderContactItem}
        keyExtractor={(item, index) => item.Id || 'key_' + index}
        contentContainerStyle={styles.listContent}
        onRefresh={refetch}
        refreshing={isRefetching}
        ListEmptyComponent={
          <View style={styles.centerContent}>
            <Text style={styles.emptyText}>No contacts found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  contactAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.sfBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contactInitial: {
    color: colors.surface,
    fontSize: 20,
    fontWeight: '600',
  },
  contactDetails: {
    flex: 1,
    marginRight: 8,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  contactId: {
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  contactChevron: {
    fontSize: 24,
    color: colors.textSecondary,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: colors.background,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.textSecondary,
  },
  errorText: {
    fontSize: 16,
    color: colors.error,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    backgroundColor: colors.sfBlue,
  },
  retryText: {
    color: colors.surface,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});

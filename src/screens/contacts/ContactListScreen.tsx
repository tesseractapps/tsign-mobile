import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { Search, Mic, UserPen } from 'lucide-react-native';
import { fetchContacts, ContactRow } from '../../services/contactServices';

export default function ContactsScreen(): React.JSX.Element {
  const [search, setSearch] = useState('');

  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['tsignContacts'],
    queryFn: fetchContacts,
    staleTime: 5 * 60 * 1000,
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return data;
    return data.filter(c => {
      const name = [c.First_Name__c, c.Last_Name__c]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      const email = (c.Email__c || '').toLowerCase();
      return name.includes(q) || email.includes(q);
    });
  }, [data, search]);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{JSON.stringify(error)}</Text>
      </View>
    );
  }

  const renderItem = ({ item, index }: { item: ContactRow; index: number }) => {
    const fullName =
      [item.First_Name__c, item.Last_Name__c].filter(Boolean).join(' ') ||
      item.Name ||
      'Unnamed Contact';

    const initial = fullName.charAt(0).toUpperCase();

    return (
      <View style={styles.card}>
        {/* Top header row */}
        <View style={styles.cardHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>

          <View style={styles.headerInfo}>
            <Text style={styles.userNameLabel}>User Name</Text>
            <Text style={styles.contactName}>{fullName}</Text>
          </View>

          <TouchableOpacity style={styles.editBtn} activeOpacity={0.7}>
            <UserPen size={20} color="#8A8F98" />
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        {/* Detail rows */}
        <View style={styles.details}>
          <DetailLine label="Email :" value={item.Email__c} />
          <DetailLine label="Contact :" value={item.Contact_Number__c} />
          <DetailLine label="Address :" value={item.Address_Data__c} />
        </View>

        {/* Bottom-right index number */}
        <Text style={styles.indexNumber}>{index + 1}</Text>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search size={20} color="#8A8F98" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Contact"
            placeholderTextColor="#8A8F98"
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity>
            <Mic size={20} color="#8A8F98" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.countRow}>
        <Text style={styles.countText}>
          <Text style={styles.countBold}>{filtered.length}</Text> /{' '}
          {data.length}
        </Text>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.Id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text>No contacts found</Text>
          </View>
        }
      />
    </View>
  );
}

function DetailLine({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel} numberOfLines={1}>
        {label}
      </Text>
      <Text style={styles.detailValue}>{value || '—'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F7FA' },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  error: { color: 'red', textAlign: 'center' },

  searchContainer: { paddingHorizontal: 16, paddingTop: 12 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E9F0',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#1A1A1A',
    paddingVertical: 0,
  },

  countRow: {
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  countText: { fontSize: 14, color: '#8A8F98' },
  countBold: { color: '#1A1A1A', fontWeight: '700' },

  listContent: { paddingHorizontal: 16, paddingBottom: 40 },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#2575B0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: { color: '#FFF', fontSize: 18, fontWeight: '700' },
  headerInfo: { flex: 1 },
  userNameLabel: {
    fontSize: 12,
    color: '#939598',
    fontWeight: '400',
    marginBottom: 2,
  },
  contactName: { fontSize: 14, fontWeight: '500', color: '#000000' },
  editBtn: { padding: 6 },

  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 12,
  },

  details: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailLabel: {
    width: 78,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    color: '#939598',
  },
  detailValue: {
    flex: 1,
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 20,
    color: '#000000',
    letterSpacing: 0.2,
  },

  indexNumber: {
    position: 'absolute',
    right: 14,
    bottom: 10,
    fontSize: 14,
    color: '#939598',
    fontWeight: '700',
  },
});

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
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../types/navigation';
export default function ContactsScreen(): React.JSX.Element {
  const [search, setSearch] = useState('');
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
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
  function formatAddress(addr: any): string | null {
    if (!addr) return null;
    if (typeof addr === 'string') return addr;
    return (
      [addr.street, addr.city, addr.state, addr.postalCode, addr.country]
        .filter(Boolean)
        .join(', ') || null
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

          <TouchableOpacity
            style={styles.editBtn}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate('EditContact', {
                contactId: item.Id,
                firstName: item.First_Name__c ?? '',
                lastName: item.Last_Name__c ?? '',
                email: item.Email__c ?? '',
                phone: item.Contact_Number__c ?? '',
                street: item.Address__Street__s ?? '',
                city: item.Address__City__s ?? '',
                state: item.Address__StateCode__s ?? '',
                postalCode: item.Address__PostalCode__s ?? '',
                country: item.Address__CountryCode__s ?? '',
              })
            }
          >
            <UserPen size={20} color="#8A8F98" />
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        {/* Detail rows */}
        <View style={styles.details}>
          <DetailLine label="Email :" value={item.Email__c} />
          <DetailLine label="Contact :" value={item.Contact_Number__c} />
          <DetailLine
            label="Address :"
            value={formatAddress(item.Address_Data__c)}
          />
        </View>

        {/* Bottom-right index number */}
        {/* <Text style={styles.indexNumber}>{index + 1}</Text> */}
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

      {/* <View style={styles.countRow}>
        <Text style={styles.countText}>
          <Text style={styles.countBold}>{filtered.length}</Text> /{' '}
          {data.length}
        </Text>
      </View> */}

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

  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    paddingBottom: 40,
  },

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
  avatarText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  headerInfo: { flex: 1 },
  userNameLabel: {
    fontSize: 12,
    color: '#939598',
    fontWeight: '400',
    marginBottom: 2,
    letterSpacing: 0.8,
  },
  contactName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
    letterSpacing: 0.8,
  },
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
    letterSpacing: 0.8,
  },
  detailValue: {
    flex: 1,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    color: '#000000',
    letterSpacing: 0.8,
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

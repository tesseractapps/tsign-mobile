import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Text,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { fetchOrganisationModule } from '../../services/organisationServices';
import {
  fetchFacilitiesByOrg,
  FacilityRecord,
} from '../../services/facilityServices';
import { SectionCard, DetailRow } from '../../components/ProfileUI';

const formatDate = (iso?: string | null): string | null => {
  if (!iso) return null;
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
};

const formatAddress = (addr: any): string | null => {
  if (!addr) return null;
  if (typeof addr === 'string') return addr;
  return (
    [addr.street, addr.city, addr.state, addr.postalCode, addr.country]
      .filter(Boolean)
      .join(', ') || null
  );
};

export default function FacilityDetailsScreen(): React.JSX.Element {
  const orgQuery = useQuery({
    queryKey: ['myOrganisation'],
    queryFn: fetchOrganisationModule,
    staleTime: 5 * 60 * 1000,
  });

  const orgId = orgQuery.data?.org?.Id;

  const facilitiesQuery = useQuery({
    queryKey: ['facilities', orgId],
    queryFn: () => fetchFacilitiesByOrg(orgId as string),
    enabled: !!orgId,
    staleTime: 5 * 60 * 1000,
  });

  if (orgQuery.isLoading || facilitiesQuery.isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (orgQuery.error || !orgId) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>
          {orgQuery.error
            ? JSON.stringify(orgQuery.error)
            : 'No organisation found'}
        </Text>
      </View>
    );
  }

  if (facilitiesQuery.error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>
          {JSON.stringify(facilitiesQuery.error)}
        </Text>
      </View>
    );
  }

  const facilities: FacilityRecord[] = facilitiesQuery.data ?? [];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {facilities.length === 0 ? (
        <SectionCard title="Facilities">
          <Text style={styles.emptyText}>No facilities found</Text>
        </SectionCard>
      ) : (
        facilities.map((fac, index) => (
          <SectionCard
            key={fac.Id}
            title={fac.Name || `Facility #${index + 1}`}
          >
            <DetailRow label="Facility Name :" value={fac.Name} />
            <DetailRow label="Contact Number :" value={fac.Phone__c} />
            <DetailRow label="Contact Email :" value={fac.Email__c} />
            <DetailRow
              label="Location :"
              value={formatAddress(fac.Address__c)}
            />
            <DetailRow
              label="Created By :"
              value={fac.CreatedBy?.Name ?? fac.CreatedById ?? null}
            />
          </SectionCard>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 20, paddingBottom: 40 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },
  error: { color: 'red', padding: 20, textAlign: 'center' },
  emptyText: { color: '#8A8F98', fontSize: 14 },
});

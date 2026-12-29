import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { ChevronRight, BadgeCheck, UserPen } from 'lucide-react-native';

const COLORS = {
  background: '#F5F7FA',
  card: '#FFFFFF',
  primary: '#0C78BA',
  textPrimary: '#000000',
  textSecondary: '#8F8F8F',
  border: '#EEF0F4',
  menuBg: '#F3F4F6',
  menuText: '#666C8E',
};

export function DetailRow({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value || '—'}</Text>
    </View>
  );
}

export function SectionCard({
  title,
  children,
  onEditPress,
}: {
  title: string;
  children: React.ReactNode;
  onEditPress?: () => void;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTitleRow}>
        <Text style={styles.cardTitle}>{title}</Text>
        {onEditPress && (
          <TouchableOpacity onPress={onEditPress} activeOpacity={0.7}>
            <UserPen size={18} color={COLORS.primary} />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.cardBody}>{children}</View>
    </View>
  );
}

export function ProfileHeader({
  imageUrl,
  name,
  verified = true,
}: {
  imageUrl?: string | null;
  name: string;
  verified?: boolean;
}) {
  return (
    <View style={styles.headerRow}>
      <View style={styles.avatarContainer}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarFallback]}>
            <Text style={styles.avatarInitial}>
              {name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.headerInfo}>
        {verified && (
          <View style={styles.verifiedBadge}>
            <BadgeCheck size={14} color="#FFFFFF" />
            <Text style={styles.verifiedText}>VERIFIED</Text>
          </View>
        )}
        <Text style={styles.headerName}>{name}</Text>
      </View>
    </View>
  );
}

export function MenuCard({
  title,
  onPress,
}: {
  title: string;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.menuCard}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.menuTitle}>{title}</Text>
      <ChevronRight size={20} color={COLORS.menuText} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  avatarContainer: {
    width: 88,
    height: 88,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: 4,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  avatarFallback: {
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '700',
  },
  headerInfo: {
    marginLeft: 16,
    flex: 1,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 6,
  },
  verifiedText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 4,
    letterSpacing: 0.5,
  },
  headerName: {
    fontSize: 20,
    fontWeight: '400',
    color: COLORS.textPrimary,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 15,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.primary,
    marginBottom: 0,
    marginTop: 0,
  },
  cardBody: {
    gap: 2,
  },
  detailRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    alignItems: 'flex-start',
  },
  detailLabel: {
    width: 150,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '400',
    color: COLORS.textSecondary,
    letterSpacing: 0.8,
  },
  detailValue: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '400',
    left: 5,
    letterSpacing: 0.8,
  },
  menuCard: {
    backgroundColor: COLORS.menuBg,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.menuText,
    letterSpacing: 0.5,
  },
});

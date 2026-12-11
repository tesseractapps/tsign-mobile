import React from 'react';
import { useAuthStore } from '../../store/authStore';
import ScreenPlaceholder from '../../components/ScreenPlaceholder';

export default function ProfileScreen(): React.JSX.Element {
  const userId = useAuthStore(state => state.credentials?.userId);
  return (
    <ScreenPlaceholder
      title="My Profile"
      subtitle={userId ? `User ID: ${userId}` : undefined}
    />
  );
}

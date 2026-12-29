import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '../store/authStore';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../types/navigation';
import LoginScreen from '../screens/auth/LoginScreen';
import NewDocumentScreen from '../screens/documents/NewDocumentScreen';
import AppDrawer from './AppDrawer';
import SubscriptionScreen from '../screens/profile/SubscriptionScreen';
import BillingInformationScreen from '../screens/profile/BillingInformationScreen';
import PaymentHistoryScreen from '../screens/profile/PaymentHistoryScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import EditContactScreen from '../screens/contacts/EditContactScreen';
import CreateTicketScreen from '../screens/ticketing/CreateTicketScreen';
import EditOrganisationScreen from '../screens/organisation/EditOrganisationScreen';
import OrgPaymentHistoryScreen from '../screens/organisation/OrgPaymentHistoryScreen';
import OrgSubscriptionBillingScreen from '../screens/organisation/OrgSubscriptionBillingScreen';
import FacilityDetailsScreen from '../screens/organisation/FacilityDetailsScreen';
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator(): React.JSX.Element {
  const status = useAuthStore(state => state.status);

  // While checking for an existing session, show a simple splash
  if (status === 'checking') {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={colors.surface} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {status === 'signedIn' ? (
        <>
          <Stack.Screen
            name="Main"
            component={AppDrawer}
            options={{ statusBarStyle: 'light' }}
          />
          <Stack.Screen
            name="NewDocument"
            component={NewDocumentScreen}
            options={{
              presentation: 'modal',
              headerShown: true,
              title: 'New Document',
              headerStyle: { backgroundColor: colors.sfBlue },
              headerTintColor: colors.surface,
            }}
          />
        </>
      ) : (
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ statusBarStyle: 'dark' }}
        />
      )}
      <Stack.Screen
        name="SubscriptionDetails"
        component={SubscriptionScreen}
        options={{
          // title: 'Subscription Details',
          headerBackTitle: 'Back',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="BillingInformation"
        component={BillingInformationScreen}
        options={{
          title: 'Billing Information',
          headerBackTitle: 'Back',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="PaymentHistory"
        component={PaymentHistoryScreen}
        options={{
          title: 'Payment History & Invoice',
          headerBackTitle: 'Back',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{
          title: 'Edit Profile',
          headerBackTitle: 'Back',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="EditContact"
        component={EditContactScreen}
        options={{
          title: 'Edit Contact',
          headerBackTitle: 'Back',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="CreateTicket"
        component={CreateTicketScreen}
        options={{
          title: 'Create Ticket',
          headerBackTitle: 'Back',
          headerShown: true,
        }}
      />

      <Stack.Screen
        name="EditOrganisation"
        component={EditOrganisationScreen}
        options={{
          title: 'Edit Organisation',
          headerBackTitle: 'Back',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="OrgSubscriptionBilling"
        component={OrgSubscriptionBillingScreen}
        options={{
          title: 'Subscription & Billing',
          headerBackTitle: 'Back',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="OrgPaymentHistory"
        component={OrgPaymentHistoryScreen}
        options={{
          title: 'Payment History & Invoice',
          headerBackTitle: 'Back',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="FacilityList"
        component={FacilityDetailsScreen}
        options={{
          title: 'Facility List',
          headerBackTitle: 'Back',
          headerShown: true,
        }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.sfBlue,
  },
});

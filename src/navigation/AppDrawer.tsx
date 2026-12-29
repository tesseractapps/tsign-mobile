import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import Icon from '../components/Icon';
import { colors } from '../theme/colors';
import type { DrawerParamList, HomeTabParamList } from '../types/navigation';
import HomeTabs from './HomeTabs';
import AppDrawerContent from './AppDrawerContent';
import ProfileScreen from '../screens/profile/ProfileScreen';
import OrganisationScreen from '../screens/organisation/OrganisationScreen';
import TicketingScreen from '../screens/ticketing/TicketingScreen';

const Drawer = createDrawerNavigator<DrawerParamList>();

// Header title follows the active bottom tab
const TAB_TITLES: Record<keyof HomeTabParamList, string> = {
  HomeTab: 'Home',
  Documents: 'Documents',
  NewDocumentTab: 'New Document',
  Signatures: 'Signatures',
  Contacts: 'Contacts',
};

export default function AppDrawer(): React.JSX.Element {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={props => <AppDrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: colors.sfBlue },
        headerTintColor: colors.surface,
        headerTitleStyle: { fontWeight: '600' },
        drawerActiveTintColor: colors.sfBlue,
        drawerInactiveTintColor: colors.textPrimary,
        drawerActiveBackgroundColor: '#e5f1fb',
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeTabs}
        options={({ route }) => {
          const tab = (getFocusedRouteNameFromRoute(route) ??
            'HomeTab') as keyof HomeTabParamList;
          return {
            title: TAB_TITLES[tab],
            drawerLabel: 'Home',
            drawerIcon: ({ color, size }) => (
              <Icon name="home" color={color} size={size} />
            ),
          };
        }}
      />
      <Drawer.Screen
        name="MyOrganisation"
        component={OrganisationScreen}
        options={{
          title: 'My Organisation',
          drawerLabel: 'My Organisation',
          drawerIcon: ({ color, size }) => (
            <Icon name="organisation" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'My Profile',
          drawerIcon: ({ color, size }) => (
            <Icon name="profile" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="Ticketing"
        component={TicketingScreen}
        options={{
          title: 'Ticketing',
          drawerIcon: ({ color, size }) => (
            <Icon name="profile" color={color} size={size} />
          ),
        }}
      />
      {/* <Drawer.Screen
        name="CreateTicket"
        component={CreateTicketScreen}
        options={{
          title: 'Create Ticket',
          drawerIcon: ({ color, size }) => (
            <Icon name="profile" color={color} size={size} />
          ),
        }}
      /> */}
    </Drawer.Navigator>
  );
}

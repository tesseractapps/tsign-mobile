import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import Icon from '../components/Icon';
import { colors } from '../theme/colors';
import type { HomeTabParamList } from '../types/navigation';
import HomeScreen from '../screens/home/HomeScreen';
import DocumentsScreen from '../screens/documents/DocumentsScreen';
import SignaturesScreen from '../screens/signatures/SignaturesScreen';
import ContactListScreen from '../screens/contacts/ContactListScreen';

const Tab = createBottomTabNavigator<HomeTabParamList>();

// Never rendered: the (+) tab opens the NewDocument modal instead
const EmptyScreen = () => null;

// Raised round (+) button in the middle of the tab bar
function NewDocumentTabButton({ style }: BottomTabBarButtonProps) {
  const navigation = useNavigation();

  return (
    <View style={[style, styles.plusWrapper]}>
      <Pressable
        style={({ pressed }) => [
          styles.plusButton,
          pressed && styles.plusPressed,
        ]}
        onPress={() => navigation.navigate('NewDocument')}
        accessibilityRole="button"
        accessibilityLabel="New document"
      >
        <Icon name="plus" size={28} color={colors.surface} strokeWidth={2.5} />
      </Pressable>
    </View>
  );
}

export default function HomeTabs(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, // the drawer already shows a header
        tabBarActiveTintColor: colors.sfBlue,
        tabBarInactiveTintColor: colors.textSecondary,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Documents"
        component={DocumentsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="documents" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="NewDocumentTab"
        component={EmptyScreen}
        options={{
          tabBarLabel: () => null,
          tabBarButton: props => <NewDocumentTabButton {...props} />,
        }}
      />
      <Tab.Screen
        name="Signatures"
        component={SignaturesScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="signature" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Contacts"
        component={ContactListScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="contacts" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  plusWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginTop: -20, // lifts the button above the tab bar
    backgroundColor: colors.sfBlue,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  plusPressed: {
    backgroundColor: colors.sfBlueDark,
  },
});

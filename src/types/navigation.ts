import type { NavigatorScreenParams } from '@react-navigation/native';

// Bottom tabs inside the drawer's Home screen

export type HomeTabParamList = {
  HomeTab: undefined;
  Documents: undefined;
  NewDocumentTab: undefined; // the (+) button – opens the NewDocument modal
  Signatures: undefined;
  Contacts: undefined;
};

// Drawer shown after login
export type DrawerParamList = {
  Home: NavigatorScreenParams<HomeTabParamList>;
  Profile: undefined;
  MyOrganisation: undefined;
  Ticketing: undefined;
  CreateTicket: undefined;
};

export type EditProfileParams = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type EditContactScreenParams = {
  contactId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

// Root stack: Login when signed out; Main (drawer) + modals when signed in
export type RootStackParamList = {
  Login: undefined;
  Main: NavigatorScreenParams<DrawerParamList>;
  NewDocument: undefined;
  SubscriptionDetails: undefined;
  BillingInformation: undefined;
  PaymentHistory: undefined;
  EditProfile: EditProfileParams;
  EditContact: EditContactScreenParams;
  Ticketing: undefined;
  CreateTicket: undefined;
  EditOrganisation: {
    orgId: string;
    email: string;
    phone: string;
    legalName: string;
    businessType: string;
    market: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  OrgSubscriptionBilling: undefined;
  OrgPaymentHistory: undefined;
  FacilityList: undefined;
};

// Lets useNavigation() know about root routes everywhere in the app
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

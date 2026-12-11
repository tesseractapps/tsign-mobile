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
};

// Root stack: Login when signed out; Main (drawer) + modals when signed in
export type RootStackParamList = {
  Login: undefined;
  Main: NavigatorScreenParams<DrawerParamList>;
  NewDocument: undefined;
};

// Lets useNavigation() know about root routes everywhere in the app
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

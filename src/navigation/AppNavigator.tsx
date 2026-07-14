import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import BottomTabNavigator from "./BottomTabNavigator";
import MyApplicationsScreen from "../screens/candidate/MyApplicationsScreen";
import EditProfileScreen from "../screens/candidate/EditProfileScreen";
import ApplicationTrackingScreen from "../screens/candidate/ApplicationTrackingScreen";
export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Main: undefined;
  MyApplications: undefined;
  EditProfile: undefined;
  ApplicationTracking: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Main" component={BottomTabNavigator} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen}  />
        <Stack.Screen name="ApplicationTracking" component={ApplicationTrackingScreen}/>


        <Stack.Screen
          name="MyApplications"
          component={MyApplicationsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
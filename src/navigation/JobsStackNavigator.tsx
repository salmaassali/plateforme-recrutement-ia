import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import JobsScreen from "../screens/candidate/JobsScreen";
import JobDetailsScreen from "../screens/candidate/JobDetailsScreen";
import ApplyScreen from "../screens/candidate/ApplyScreen";

export type JobsStackParamList = {
  Jobs: undefined;
  JobDetails: { jobId: number };
  Apply: { jobId: number };
};

const Stack = createNativeStackNavigator<JobsStackParamList>();

export default function JobsStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Jobs"
        component={JobsScreen}
        options={{ title: "Offres" }}
      />

      <Stack.Screen
        name="JobDetails"
        component={JobDetailsScreen}
        options={{ title: "Détails de l'offre" }}
      />

      <Stack.Screen
        name="Apply"
        component={ApplyScreen}
        options={{ title: "Postuler" }}
      />
    </Stack.Navigator>
  );
}
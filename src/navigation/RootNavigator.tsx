import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MealsListScreen, { RootStackParamList } from "./screens/MealsListScreen";
import MealDetailsScreen from "./screens/MealDetailsScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#FFF1E6",
  },
};

export default function RootNavigator() {
  return (
    <NavigationContainer theme={MyTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: "#FFF1E6",
          },
          headerTitleStyle: {
            color: "#3E3E3E",
          },
          headerTintColor: "#3E3E3E",
        }}
      >
        <Stack.Screen
          name="MealsList"
          component={MealsListScreen}
          options={{
            title: "Meals",
          }}
        />
        <Stack.Screen
          name="MealDetails"
          component={MealDetailsScreen}
          options={({ route }) => ({
            title: route.params?.title || "Meal Details",
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

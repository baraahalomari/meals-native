import { useEffect, useLayoutEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";
import LoadingOverlay from "../components/LoadingOverlay";
import ErrorState from "../components/ErrorState";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "./MealsListScreen";
import { Meal } from "../../types/meal";
import { getMealById } from "../../services/mealApi";

const { width } = Dimensions.get("window");

type Props = NativeStackScreenProps<RootStackParamList, "MealDetails">;

export default function MealDetailsScreen({ route, navigation }: Props) {
  const { id, title } = route.params;
  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useLayoutEffect(() => {
    if (title) navigation.setOptions({ title });
  }, [navigation, title]);

  useEffect(() => {
    (async () => {
      try {
        setError(null);
        setLoading(true);
        const data = await getMealById(id);
        setMeal(data);
      } catch (e: any) {
        setError(e?.message ?? "Failed to load meal");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <LoadingOverlay />;
  if (error) return <ErrorState message={error} />;
  if (!meal) return <ErrorState message="Meal not found." />;

  const ingredients: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const ing = (meal as any)[`strIngredient${i}`];
    const measure = (meal as any)[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push(`${ing}${measure ? ` - ${measure}` : ""}`);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {meal.strMealThumb && (
        <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
      )}

      <View style={styles.header}>
        <Text style={styles.title}>{meal.strMeal}</Text>
        {!!meal.strCategory && (
          <Text style={styles.category}>{meal.strCategory}</Text>
        )}
      </View>

      {!!ingredients.length && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🧾 Ingredients</Text>
          {ingredients.map((item, idx) => (
            <Text key={idx} style={styles.ingredient}>
              • {item}
            </Text>
          ))}
        </View>
      )}

      {!!meal.strInstructions && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>👨‍🍳 Instructions</Text>
          <Text style={styles.instructions}>{meal.strInstructions}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#FFF1E6", gap: 20 },
  image: {
    width: width - 32,
    height: 240,
    borderRadius: 16,
    alignSelf: "center",
  },
  header: { marginTop: 12 },
  title: { fontSize: 22, fontWeight: "700", color: "#3E3E3E" },
  category: { fontSize: 15, color: "#6b7280", marginTop: 4 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    gap: 8,
  },
  cardTitle: { fontSize: 18, fontWeight: "700", color: "#3E3E3E" },
  ingredient: { fontSize: 14, lineHeight: 22, color: "#374151" },
  instructions: {
    fontSize: 15,
    lineHeight: 22,
    color: "#3E3E3E",
    textAlign: "justify",
  },
});

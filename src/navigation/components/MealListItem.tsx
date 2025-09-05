import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import type { Meal } from "../../types/meal";

export default function MealListItem({
  meal,
  onPress,
}: {
  meal: Meal;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {meal.strMealThumb ? (
        <Image source={{ uri: meal.strMealThumb }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.thumbFallback]}>
          <Text style={styles.fallbackText}>🍴</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {meal.strMeal}
        </Text>
        {!!meal.strCategory && (
          <Text style={styles.subtitle}>{meal.strCategory}</Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    // shadow for iOS
    shadowColor: "#FF6B35",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    // elevation for Android
    elevation: 2,
    marginHorizontal: 16
  },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: "#f3f4f6",
  },
  thumbFallback: {
    justifyContent: "center",
    alignItems: "center",
  },
  fallbackText: {
    fontSize: 20,
    color: "#9ca3af",
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#3E3E3E",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: "#6b7280",
  },
});

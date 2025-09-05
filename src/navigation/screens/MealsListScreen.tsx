import { useCallback, useMemo } from "react";
import { View, FlatList, RefreshControl, StyleSheet } from "react-native";
import SearchBar from "../components/SearchBar";
import MealListItem from "../components/MealListItem";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import LetterPicker from "../components/LetterPicker";
import MealsSkeleton from "../components/MealsSkeleton";
import { useMeals } from "../../hooks/useMeals";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackParamList = {
  MealsList: undefined;
  MealDetails: { id: string; title?: string };
};
type Props = NativeStackScreenProps<RootStackParamList, "MealsList">;

export default function MealsListScreen({ navigation }: Props) {
  const { meals, loading, error, setSearch, onRefresh, reload, letter, setLetter, search } = useMeals("a");

  const openDetails = useCallback(
    (id: string, title?: string) => navigation.navigate("MealDetails", { id, title }),
    [navigation]
  );

  const header = useMemo(
    () => (
      <View style={styles.headerOuter}>
        <View style={styles.headerCard}>
          <SearchBar onSearch={setSearch} search={search} />
        </View>
        <LetterPicker selected={letter} onSelect={setLetter} />
      </View>
    ),
    [letter, setLetter, setSearch, search]
  );

  if (loading && meals.length === 0 && !error) {
    return (
      <View style={styles.screen}>
        {header}
        <MealsSkeleton />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {error ? (
        <>
          {header}
          <ErrorState message={error} onRetry={reload} />
        </>
      ) : (
        <FlatList
          data={meals}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => (
            <MealListItem meal={item} onPress={() => openDetails(item.idMeal, item.strMeal)} />
          )}
          ListHeaderComponent={header}
          // stickyHeaderIndices={[0]}
          contentContainerStyle={styles.listContent}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={onRefresh} />}
          ListEmptyComponent={<EmptyState text="No meals to show." />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFF1E6" },
  headerOuter: {
    backgroundColor: "#FFF1E6",
    paddingVertical: 5,
    zIndex: 10,
    elevation: 4,
    marginBottom: 8,
  },
  headerCard: {
    backgroundColor: "#FFF1E6",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    shadowColor: "#FF6B35",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  listContent: { paddingHorizontal: 0, paddingBottom: 24 },
});

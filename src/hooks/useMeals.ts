import { useCallback, useEffect, useState } from "react";
import { Meal } from "../types/meal";
import { listMealsByFirstLetter, searchMealsByName } from "../services/mealApi";

export function useMeals(initialLetter: string = "a") {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [letter, setLetterState] = useState(initialLetter);

  const load = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);

      const data =
        search.trim().length > 0
          ? await searchMealsByName(search)
          : await listMealsByFirstLetter(letter);

      setMeals(data);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load meals");
    } finally {
      setLoading(false);
    }
  }, [letter, search]);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = async () => {
    await load();
  };

  const setLetter = (newLetter: string) => {
    setSearch("");
    setLetterState(newLetter);
  };

  return {
    meals,
    loading,
    error,
    setSearch,
    setLetter,
    letter,
    search,
    onRefresh,
    reload: load,
  };
}

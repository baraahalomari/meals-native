import type { MealsResponse } from "../types/meal";

const BASE = "https://www.themealdb.com/api/json/v1/1";

export async function listMealsByFirstLetter(letter: string) {
  const res = await fetch(`${BASE}/search.php?f=${letter}`);
  if (!res.ok) throw new Error("Failed to fetch meals");
  const data: MealsResponse = await res.json();
  return data.meals ?? [];
}

export async function searchMealsByName(name: string) {
  const res = await fetch(`${BASE}/search.php?s=${encodeURIComponent(name)}`);
  if (!res.ok) throw new Error("Failed to search meals");
  const data: MealsResponse = await res.json();
  return data.meals ?? [];
}

export async function getMealById(id: string) {
  const res = await fetch(`${BASE}/lookup.php?i=${id}`);
  if (!res.ok) throw new Error("Failed to fetch meal details");
  const data: MealsResponse = await res.json();
  return (data.meals ?? [])[0] ?? null;
}

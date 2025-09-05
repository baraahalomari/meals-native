import { useState, useRef } from "react";
import { View, TextInput, StyleSheet } from "react-native";

type Props = {
  initial?: string;
  placeholder?: string;
  onSearch: (value: string) => void;
  search: string;
};

export default function SearchBar({
  initial = "",
  placeholder = "Search meals...",
  onSearch,
  search,
}: Props) {
  const [query, setQuery] = useState(search || initial);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  const handleChange = (text: string) => {
    setQuery(text);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      onSearch(text.trim());
    }, 500);
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={query}
        onChangeText={handleChange}
        placeholder={placeholder}
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={() => onSearch(query.trim())}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", padding: 8, gap: 8 },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
});

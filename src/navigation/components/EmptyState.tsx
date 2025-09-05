import { View, Text, StyleSheet } from "react-native";
export default function EmptyState({ text = "No meals found." }: { text?: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { padding: 24, alignItems: "center" }, text: { color: "#6b7280" } });
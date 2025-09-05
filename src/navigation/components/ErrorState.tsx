import { View, Text, Pressable, StyleSheet } from "react-native";

type Props = { message?: string; onRetry?: () => void };
export default function ErrorState({ message = "Something went wrong.", onRetry }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
      {onRetry && (
        <Pressable style={styles.btn} onPress={onRetry}>
          <Text style={styles.btnText}>Retry</Text>
        </Pressable>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  container: { padding: 24, alignItems: "center", gap: 12 },
  text: { color: "#b91c1c", fontWeight: "600" },
  btn: { backgroundColor: "#111827", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  btnText: { color: "#fff", fontWeight: "700" },
});
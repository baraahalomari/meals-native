import { ActivityIndicator, View, StyleSheet } from "react-native";
export default function LoadingOverlay() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, alignItems: "center", justifyContent: "center" } });
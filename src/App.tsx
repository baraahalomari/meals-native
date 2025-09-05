import React, { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import LottieView from "lottie-react-native";
import RootNavigator from "./navigation/RootNavigator";

export function App() {
  const [isAnimationDone, setIsAnimationDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimationDone(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!isAnimationDone) {
    return (
      <View style={styles.splashContainer}>
        <LottieView
          source={require("./assets/Food-prep.json")}
          autoPlay
          loop={false}
          onAnimationFinish={() => setIsAnimationDone(true)}
          style={{ width: 300, height: 300 }}
        />
      </View>
    );
  }

  return <RootNavigator />;
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: "#FFF1E6",
    justifyContent: "center",
    alignItems: "center",
  },
});

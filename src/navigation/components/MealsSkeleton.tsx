import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated, Easing, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

function Shimmer() {
  const progress = useRef(new Animated.Value(-1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [progress]);

  const translateX = progress.interpolate({
    inputRange: [-1, 1],
    outputRange: [-SCREEN_WIDTH, SCREEN_WIDTH],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { transform: [{ translateX }] }]}
    >
      <LinearGradient
        start={[0, 0]}
        end={[1, 0]}
        colors={["rgba(255,255,255,0)", "rgba(255,255,255,0.55)", "rgba(255,255,255,0)"]}
        style={{ flex: 1 }}
      />
    </Animated.View>
  );
}

const Bone = ({ style }: { style?: any }) => (
  <View style={[styles.bone, style]}>
    <Shimmer />
  </View>
);

export default function MealsSkeleton() {
  return (
    <View style={styles.wrap}>
      {Array.from({ length: 8 }).map((_, i) => (
        <View key={i} style={styles.row}>
          <Bone style={styles.thumb} />
          <View style={styles.textCol}>
            <Bone style={{ width: "70%", height: 16, marginBottom: 10 }} />
            <Bone style={{ width: "45%", height: 14 }} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 16 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  bone: {
    backgroundColor: "#e5e7eb",
    borderRadius: 14,
    overflow: "hidden",
  },
  thumb: { width: 80, height: 80, borderRadius: 16 },
  textCol: { flex: 1, marginLeft: 16 },
});

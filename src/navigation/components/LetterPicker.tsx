import React from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";

interface LetterSelectorProps {
  selected: string;
  onSelect: (letter: string) => void;
}

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function LetterSelector({ selected, onSelect }: LetterSelectorProps) {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {alphabet.map((letter) => {
          const isActive = selected === letter.toLowerCase();
          return (
            <TouchableOpacity
              key={letter}
              style={[styles.letterButton, isActive && styles.selectedButton]}
              onPress={() => onSelect(letter.toLowerCase())}
              activeOpacity={0.8}
            >
              <Text style={[styles.letterText, isActive && styles.selectedText]}>
                {letter}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  scrollContent: {
    paddingHorizontal: 8,
    gap: 8,
  },
  letterButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#fff",
    shadowColor: "#FF6B35",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
    zIndex: 12
  },
  selectedButton: {
    backgroundColor: "#FF6B35",
    shadowColor: "#FF6B35",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  letterText: {
    fontSize: 15,
    color: "#3E3E3E",
    fontWeight: "500",
  },
  selectedText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});

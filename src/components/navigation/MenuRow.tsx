import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

type MenuRowProps = {
  title: string;
  description?: string;
  onPress: () => void;
};

export function MenuRow({ title, description, onPress }: MenuRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.labels}>
        <Text style={styles.title}>{title}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      <Svg width={16} height={16} viewBox="0 0 16 16" aria-hidden>
        <Path
          d="m6 3.5 4.5 4.5L6 12.5"
          fill="none"
          stroke="#78827A"
          strokeWidth={1.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 8,
    backgroundColor: "#FFF",
  },
  pressed: { backgroundColor: "#F6F6F6" },
  labels: { flex: 1, gap: 3 },
  title: { color: "#19211C", fontSize: 16, lineHeight: 22, fontWeight: "500" },
  description: { color: "#78827A", fontSize: 12, lineHeight: 17 },
});

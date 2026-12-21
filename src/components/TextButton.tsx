import { Pressable, StyleSheet, Text } from "react-native";

const toneColors = {
  primary: "#3D792E",
  neutral: "#19211C",
  destructive: "#D93636",
} as const;

export type TextButtonProps = {
  label: string;
  onPress: () => void;
  tone?: keyof typeof toneColors;
  disabled?: boolean;
};

export function TextButton({
  label,
  onPress,
  tone = "primary",
  disabled = false,
}: TextButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text
        style={[
          styles.label,
          { color: disabled ? "#A7AFAA" : toneColors[tone] },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 44,
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.85,
  },
});

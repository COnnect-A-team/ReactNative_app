import type { ReactNode } from "react";
import { Pressable, StyleSheet } from "react-native";

export type IconButtonProps = {
  accessibilityLabel: string;
  renderIcon: (color: string) => ReactNode;
  onPress: () => void;
  variant?: "plain" | "outlined";
  disabled?: boolean;
};

export function IconButton({
  accessibilityLabel,
  renderIcon,
  onPress,
  variant = "plain",
  disabled = false,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === "outlined" && styles.outlined,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      {renderIcon(disabled ? "#ACC5A7" : "#3D792E")}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
  },
  outlined: {
    backgroundColor: "#F1F7E9",
    borderColor: "#94C443",
  },
  disabled: {
    backgroundColor: "#F5F5F5",
    borderColor: "transparent",
  },
  pressed: {
    opacity: 0.85,
  },
});

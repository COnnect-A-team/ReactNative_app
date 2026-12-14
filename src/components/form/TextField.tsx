import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";

type TextFieldProps = Omit<TextInputProps, "style"> & {
  label: string;
  error?: string;
  disabled?: boolean;
  showFocusStyle?: boolean;
};

export function TextField({
  label,
  error,
  disabled = false,
  editable = true,
  autoFocus = false,
  showFocusStyle = false,
  onFocus,
  onBlur,
  ...inputProps
}: TextFieldProps) {
  const inactive = disabled || !editable;
  const [focused, setFocused] = useState(autoFocus && !inactive);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.frame,
          (focused || showFocusStyle) && styles.focused,
          error && styles.invalid,
          inactive && styles.disabled,
        ]}
      >
        <TextInput
          {...inputProps}
          accessibilityLabel={inputProps.accessibilityLabel ?? label}
          autoFocus={autoFocus && !inactive}
          editable={!inactive}
          aria-disabled={inactive}
          underlineColorAndroid="transparent"
          placeholderTextColor="#78827A"
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={styles.input}
        />
      </View>
      {error ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 10 },
  label: { color: "#19211C", fontSize: 16, lineHeight: 22, fontWeight: "500" },
  frame: {
    minHeight: 64,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E2EAE1",
    backgroundColor: "#FFF",
    paddingHorizontal: 19,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    paddingHorizontal: 0,
    backgroundColor: "transparent",
    outlineWidth: 0,
    color: "#19211C",
    fontSize: 16,
  },
  focused: {
    borderColor: "#94C443",
    borderWidth: 3,
    paddingHorizontal: 18,
  },
  invalid: { borderColor: "#F03232", borderWidth: 1, paddingHorizontal: 19 },
  disabled: {
    backgroundColor: "#F6F6F6",
    borderColor: "#E2EAE1",
    borderWidth: 1,
    paddingHorizontal: 19,
  },
  error: { color: "#F03232", fontSize: 12 },
});

import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

type SearchFieldProps = Pick<
  TextInputProps,
  "placeholder" | "onSubmitEditing"
> & {
  value: string;
  onChangeText: (value: string) => void;
  loading?: boolean;
  disabled?: boolean;
  showFocusStyle?: boolean;
};

const muted = "#78827A";
const disabledColor = "#B4BCB6";

export function SearchField({
  value,
  onChangeText,
  placeholder = "식품 이름을 검색해 주세요",
  onSubmitEditing,
  loading = false,
  disabled = false,
  showFocusStyle = false,
}: SearchFieldProps) {
  const [focused, setFocused] = useState(false);
  const showFocus = !disabled && (focused || showFocusStyle);

  return (
    <View
      style={[
        styles.field,
        showFocus && styles.focused,
        disabled && styles.disabled,
      ]}
    >
      <Svg width={20} height={20} viewBox="0 0 24 24" aria-hidden>
        <Circle
          cx={10.5}
          cy={10.5}
          r={7.5}
          fill="none"
          stroke={disabled ? disabledColor : "#39782C"}
          strokeWidth={1.8}
        />
        <Path
          d="m16 16 5 5"
          stroke={disabled ? disabledColor : "#39782C"}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      </Svg>
      <TextInput
        accessibilityLabel="식품 이름 검색"
        aria-disabled={disabled}
        value={value}
        editable={!disabled}
        placeholder={placeholder}
        placeholderTextColor={disabled ? disabledColor : muted}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        returnKeyType="search"
        underlineColorAndroid="transparent"
        style={[styles.input, disabled && styles.disabledInput]}
      />
      {!disabled && loading && (
        <View
          accessibilityLabel="검색 중"
          accessibilityRole="progressbar"
          style={styles.dots}
        >
          {[0, 1, 2].map((dot) => (
            <View key={dot} style={styles.dot} />
          ))}
        </View>
      )}
      {!disabled && !loading && value.length > 0 && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="검색어 지우기"
          onPress={() => onChangeText("")}
          style={styles.clear}
        >
          <Svg width={16} height={16} viewBox="0 0 16 16" aria-hidden>
            <Path
              d="m4 4 8 8m0-8-8 8"
              stroke={muted}
              strokeWidth={1.3}
              strokeLinecap="round"
            />
          </Svg>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 17,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#E2EAE1",
    backgroundColor: "#FFF",
  },
  focused: { borderColor: "#94C443", borderWidth: 2, paddingHorizontal: 16 },
  disabled: { backgroundColor: "#F8F8F8", borderColor: "#EEF2EE" },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 44,
    padding: 0,
    outlineWidth: 0,
    fontSize: 16,
    color: muted,
  },
  disabledInput: { color: disabledColor },
  clear: {
    width: 44,
    height: 44,
    marginLeft: -10,
    marginRight: -13,
    alignItems: "center",
    justifyContent: "center",
  },
  dots: { flexDirection: "row", gap: 3 },
  dot: { width: 5, height: 5, borderRadius: 3, backgroundColor: "#94C443" },
});

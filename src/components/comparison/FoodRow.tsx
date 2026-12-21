import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";
import { FoodThumbnail } from "./FoodThumbnail";

type FoodRowProps = {
  name: string;
  details: string;
  image?: ImageSourcePropType;
} & (
  | { mode: "select"; selected: boolean; onSelect: () => void }
  | { mode: "remove"; onRemove: () => void }
);

export function FoodRow(props: FoodRowProps) {
  const content = (
    <>
      <FoodThumbnail source={props.image} size={48} />
      <View style={styles.info}>
        <Text style={styles.name}>{props.name}</Text>
        <Text style={styles.details}>{props.details}</Text>
      </View>
    </>
  );

  if (props.mode === "select") {
    return (
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={`${props.name}, ${props.details}`}
        accessibilityState={{ checked: props.selected }}
        onPress={props.onSelect}
        style={styles.row}
      >
        {content}
        {props.selected && <Text style={styles.check}>✓</Text>}
      </Pressable>
    );
  }

  return (
    <View style={styles.row}>
      {content}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${props.name} 삭제`}
        onPress={props.onRemove}
        style={styles.action}
      >
        <Text style={styles.remove}>×</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 56,
    paddingHorizontal: 8,
  },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: "600", color: "#19211C" },
  details: { marginTop: 3, fontSize: 12, color: "#69756C" },
  action: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  remove: { fontSize: 22, color: "#69756C" },
  check: { width: 44, textAlign: "center", fontSize: 18, color: "#3D792E" },
});

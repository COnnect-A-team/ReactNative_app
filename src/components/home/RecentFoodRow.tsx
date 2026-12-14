import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";

type RecentFoodRowProps = {
  name: string;
  viewedDateLabel: string;
  image: ImageSourcePropType;
  onPress: () => void;
};

export function RecentFoodRow({
  name,
  viewedDateLabel,
  image,
  onPress,
}: RecentFoodRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name} 상세 보기, ${viewedDateLabel} 조회`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Image source={image} resizeMode="contain" style={styles.image} />
      <View style={styles.labels}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.date}>{viewedDateLabel}</Text>
      </View>
      <View aria-hidden style={styles.chevron} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 65,
    paddingRight: 12,
    borderRadius: 16,
    gap: 12,
  },
  pressed: { backgroundColor: "#F6F6F6" },
  image: { width: 65, height: 65, borderRadius: 16, backgroundColor: "#FFF" },
  labels: { flex: 1, gap: 2 },
  name: { fontSize: 22, color: "#19211C", fontWeight: "500" },
  date: { fontSize: 18, color: "#69756C" },
  chevron: {
    width: 6,
    height: 6,
    borderColor: "#69756C",
    borderTopWidth: 1,
    borderRightWidth: 1,
    transform: [{ rotate: "45deg" }],
  },
});

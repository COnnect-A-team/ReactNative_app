import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { ImageSourcePropType } from "react-native";

type GroupCardProps = {
  title: string;
  foodCount: number;
  updatedLabel: string;
  thumbnails: ReadonlyArray<{ id: string; source?: ImageSourcePropType }>;
  onCompare: () => void;
} & (
  | { variant: "full"; onMenu: () => void }
  | { variant: "compact"; onOpen: () => void }
);

export function GroupCard(props: GroupCardProps) {
  const { title, foodCount, updatedLabel, thumbnails, onCompare } = props;
  const full = props.variant === "full";

  return (
    <View style={[styles.card, full && styles.full]}>
      <View style={styles.row}>
        <View style={styles.summary}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.meta}>
            식품 {foodCount}개 · {updatedLabel}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={full ? `${title} 더보기` : `${title} 열기`}
          hitSlop={4}
          onPress={props.variant === "full" ? props.onMenu : props.onOpen}
          style={styles.headerButton}
        >
          <Text style={styles.headerIcon}>{full ? "⋯" : "›"}</Text>
        </Pressable>
      </View>

      <View style={styles.thumbnails}>
        {thumbnails.slice(0, 3).map(({ id, source }) => (
          <View key={id} style={styles.thumbnail} aria-hidden>
            {source ? (
              <Image
                source={source}
                resizeMode="contain"
                style={styles.image}
              />
            ) : (
              <View style={styles.placeholder}>
                <View style={styles.placeholderCap} />
                <View style={styles.placeholderLabel} />
              </View>
            )}
          </View>
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onCompare}
        style={({ pressed }) => [
          styles.row,
          styles.compare,
          full && styles.divider,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.compareLabel}>영양정보 비교하기</Text>
        <Text style={styles.compareIcon} aria-hidden>
          ›
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, gap: 12 },
  full: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E0E8DF",
    borderWidth: 1,
    borderRadius: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  summary: { flex: 1, gap: 2 },
  title: { color: "#222A24", fontSize: 16, fontWeight: "600" },
  meta: { color: "#66716A", fontSize: 12 },
  headerButton: {
    minWidth: 36,
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  headerIcon: { color: "#66716A", fontSize: 22 },
  thumbnails: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  thumbnail: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F6F5",
    borderColor: "#E0E8DF",
    borderWidth: 1,
    borderRadius: 8,
  },
  image: { width: 36, height: 36 },
  placeholder: {
    width: 17,
    height: 27,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    borderColor: "#E0E8DF",
    borderWidth: 1,
    overflow: "hidden",
    alignItems: "center",
  },
  placeholderCap: { width: "100%", height: 5, backgroundColor: "#94C443" },
  placeholderLabel: {
    width: 9,
    height: 2,
    marginTop: 8,
    backgroundColor: "#3D792E",
  },
  compare: { minHeight: 44, paddingRight: 8 },
  divider: { borderTopWidth: 1, borderTopColor: "#E0E8DF", paddingTop: 8 },
  compareLabel: { color: "#3D792E", fontSize: 14, fontWeight: "500" },
  compareIcon: { color: "#3D792E", fontSize: 22 },
  pressed: { opacity: 0.7 },
});

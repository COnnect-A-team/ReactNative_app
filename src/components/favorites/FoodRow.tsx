import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";
import Svg, { Path } from "react-native-svg";

type FoodRowProps = {
  name: string;
  savedDateLabel: string;
  image?: ImageSourcePropType;
  favorite: boolean;
  onDetails: () => void;
  onFavoriteChange: (favorite: boolean) => void;
};

export function FoodRow({
  name,
  savedDateLabel,
  image,
  favorite,
  onDetails,
  onFavoriteChange,
}: FoodRowProps) {
  const heartColor = favorite ? "#EB302E" : "#39782B";

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${name} 상세 보기, ${savedDateLabel} 저장`}
        onPress={onDetails}
        style={styles.details}
      >
        <View style={styles.thumbnail} aria-hidden>
          {image ? (
            <Image source={image} resizeMode="contain" style={styles.image} />
          ) : (
            <View style={styles.carton}>
              <Text style={styles.cartonBrand}>서울우유</Text>
              <Text style={styles.cartonLabel}>우유</Text>
            </View>
          )}
        </View>
        <View style={styles.labels}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.caption}>
            {savedDateLabel} 저장 · 상세 보기 ›
          </Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${name} 즐겨찾기`}
        aria-pressed={favorite}
        onPress={() => onFavoriteChange(!favorite)}
        style={styles.favorite}
      >
        <Svg width={27} height={27} viewBox="0 0 24 24" aria-hidden>
          <Path
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"
            fill={favorite ? heartColor : "none"}
            stroke={heartColor}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </Svg>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 64 },
  details: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    minHeight: 64,
  },
  thumbnail: {
    width: 64,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  image: { width: 48, height: 48 },
  carton: {
    width: 24,
    height: 36,
    borderRadius: 2,
    borderTopWidth: 7,
    borderTopColor: "#137E49",
    borderBottomWidth: 8,
    borderBottomColor: "#137E49",
    backgroundColor: "#F2F6EC",
    alignItems: "center",
    justifyContent: "center",
  },
  cartonBrand: { fontSize: 5, fontWeight: "700", color: "#BB2823" },
  cartonLabel: { fontSize: 7, color: "#137E49", fontWeight: "700" },
  labels: { flex: 1, gap: 5 },
  name: { color: "#19211C", fontSize: 20, fontWeight: "600" },
  caption: { color: "#78837B", fontSize: 14 },
  favorite: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});

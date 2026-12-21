import {
  Image,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";

type RankRowProps = {
  rank: number;
  foodName: string;
  score: number;
  nutrientSummary: string;
  thumbnail?: ImageSourcePropType;
  highlighted?: boolean;
};

export function RankRow({
  rank,
  foodName,
  score,
  nutrientSummary,
  thumbnail,
  highlighted = rank === 1,
}: RankRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.header}>
        <Text style={[styles.number, highlighted && styles.highlight]}>
          {rank}위
        </Text>
        <View style={styles.thumbnail} aria-hidden>
          {thumbnail ? (
            <Image source={thumbnail} resizeMode="cover" style={styles.image} />
          ) : (
            <View style={styles.placeholder} />
          )}
        </View>
        <View style={styles.food}>
          <Text style={styles.name}>{foodName}</Text>
          <Text style={styles.caption}>상대 적합도</Text>
        </View>
        <Text style={[styles.number, highlighted && styles.highlight]}>
          {score}점
        </Text>
      </View>
      <Text style={styles.caption}>{nutrientSummary}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingVertical: 10, gap: 10 },
  header: { flexDirection: "row", alignItems: "center", gap: 9 },
  number: { color: "#19211C", fontSize: 16, fontWeight: "500" },
  highlight: { color: "#39782C" },
  thumbnail: {
    width: 32,
    height: 38,
    borderRadius: 4,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F6F6F6",
  },
  placeholder: {
    width: 13,
    height: 24,
    borderRadius: 4,
    backgroundColor: "#94C443",
  },
  image: { width: "100%", height: "100%" },
  food: { flex: 1, gap: 2 },
  name: { color: "#19211C", fontSize: 13, fontWeight: "500" },
  caption: { color: "#69756C", fontSize: 11, lineHeight: 15 },
});

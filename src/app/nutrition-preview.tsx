import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import {
  BasisSelector,
  CalorieIndicator,
  CalorieSummary,
  Disclosure,
  NutrientCup,
  NutrientRing,
  ProgressRow,
  nutrientColors,
  type BasisMode,
} from "../components/nutrition/Nutrition";

const total = 200;
const format = (value: number) => Number(value.toFixed(2));

const nutrientLabels = {
  carbohydrate: "탄수화물",
  protein: "단백질",
  fat: "지방",
  calcium: "칼슘",
  sodium: "나트륨",
  fiber: "식이섬유",
  cholesterol: "콜레스테롤",
  saturatedFat: "포화지방",
  transFat: "트랜스지방",
  sugar: "당류",
} satisfies Record<keyof typeof nutrientColors, string>;

export default function NutritionPreview() {
  const [customExample, setCustomExample] = useState<BasisMode>("custom");
  const [totalExample, setTotalExample] = useState<BasisMode>("total");
  const [mode, setMode] = useState<BasisMode>("total");
  const [custom, setCustom] = useState(String(total));
  const parsed = Number(custom);
  const ratio =
    mode === "custom" && Number.isFinite(parsed) && parsed > 0
      ? parsed / total
      : 1;
  const scale = (value: number) => format(value * ratio);
  const kcal = scale(135);
  const caloriePercent = format(kcal / 20);
  const level =
    caloriePercent < 10
      ? 0
      : caloriePercent < 25
        ? 1
        : caloriePercent < 50
          ? 2
          : caloriePercent < 100
            ? 3
            : 4;
  const protein = {
    label: "단백질",
    amount: `${scale(3.5)} g`,
    percent: scale(7),
    color: "#94C443",
  };

  const basis = {
    total,
    custom,
    unit: "mL",
    onCustomChange: (value: string) => {
      const normalized = value.replace(",", ".");
      if (/^\d{0,5}(\.\d{0,2})?$/.test(normalized)) {
        setCustom(normalized);
        setMode("custom");
      }
    },
  };
  const detailRows = [
    ["당류", `${scale(10)} g · ${scale(10)}%`],
    ["포화지방", `${scale(5)} g · ${scale(33)}%`],
    ["콜레스테롤", `${scale(25)} mg · ${scale(8)}%`],
    ["트랜스지방", `${scale(0.5)} g 미만`],
  ].map(([name, amount]) => (
    <View key={name} style={styles.detail}>
      <Text style={styles.text}>{name}</Text>
      <Text style={styles.text}>{amount}</Text>
    </View>
  ));
  const carbohydrate = {
    label: "탄수화물",
    amount: `${scale(10)} g`,
    color: nutrientColors.carbohydrate,
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.board}>
        <ScrollView horizontal contentContainerStyle={styles.strip}>
          <View style={[styles.panel, styles.basisExamples]}>
            <BasisSelector
              {...basis}
              mode={customExample}
              onModeChange={(next) => {
                setCustomExample(next);
                setMode(next);
              }}
            />
            <BasisSelector
              {...basis}
              mode={totalExample}
              onModeChange={(next) => {
                setTotalExample(next);
                setMode(next);
              }}
            />
          </View>
          <View style={[styles.panel, styles.flames]}>
            <CalorieIndicator level={0} size={20} />
            {([0, 1, 2, 3, 4] as const).map((variant) => (
              <CalorieIndicator key={variant} level={variant} />
            ))}
          </View>
          <View style={[styles.panel, styles.summaryPanel]}>
            <CalorieSummary
              kcal={kcal}
              percent={caloriePercent}
              level={level}
            />
          </View>
          <View style={styles.ringPanel}>
            <NutrientRing
              label="칼슘"
              amount={`${scale(200)} mg`}
              percent={scale(29)}
              color={nutrientColors.calcium}
            />
          </View>
          <View style={[styles.exampleGrid, styles.disclosures]}>
            <View style={styles.panel}>
              <Disclosure>{detailRows}</Disclosure>
            </View>
            <View style={styles.panel}>
              <Disclosure defaultExpanded>{detailRows}</Disclosure>
            </View>
          </View>
          <View style={styles.cups}>
            <NutrientCup {...carbohydrate} percent={scale(101)} />
            <NutrientCup {...carbohydrate} percent={scale(3)} />
          </View>
          <View style={[styles.exampleGrid, styles.progressExamples]}>
            <View style={styles.panel}>
              <ProgressRow {...protein} />
            </View>
            <View style={styles.panel}>
              <ProgressRow {...protein} showFill={false} />
            </View>
          </View>
        </ScrollView>
        <View style={styles.palette}>
          <Text accessibilityRole="header" style={styles.paletteTitle}>
            영양소별 그래프 색상
          </Text>
          <View style={styles.swatches}>
            {(
              Object.keys(nutrientLabels) as (keyof typeof nutrientColors)[]
            ).map((nutrient) => (
              <View key={nutrient} style={styles.swatch}>
                <View
                  style={[
                    styles.sample,
                    { backgroundColor: nutrientColors[nutrient] },
                  ]}
                />
                <View>
                  <Text style={styles.swatchLabel}>
                    {nutrientLabels[nutrient]}
                  </Text>
                  <Text style={styles.text}>{nutrientColors[nutrient]}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF" },
  content: { alignItems: "center", paddingHorizontal: 24, paddingVertical: 36 },
  board: { width: "100%", maxWidth: 960, gap: 28 },
  strip: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 36,
    paddingBottom: 22,
  },
  panel: { width: 280 },
  basisExamples: { width: 310, gap: 24 },
  flames: { flexDirection: "row", alignItems: "flex-end", gap: 12 },
  summaryPanel: { justifyContent: "center" },
  ringPanel: { width: 110 },
  exampleGrid: { flexDirection: "row", gap: 24, alignItems: "flex-start" },
  disclosures: { width: 584 },
  cups: { gap: 14, width: 125 },
  progressExamples: { width: 584 },
  detail: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    paddingVertical: 5,
  },
  text: { color: "#19211C" },
  palette: {
    borderWidth: 1,
    borderColor: "#E2EAE1",
    borderRadius: 18,
    padding: 20,
    gap: 16,
  },
  paletteTitle: { color: "#19211C", fontSize: 20, fontWeight: "700" },
  swatches: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  swatch: {
    flexBasis: "18%",
    minWidth: 126,
    flexGrow: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 12,
    padding: 8,
    backgroundColor: "#F4F6F5",
  },
  sample: { width: 42, height: 42, borderRadius: 8 },
  swatchLabel: { color: "#19211C", fontWeight: "600" },
});

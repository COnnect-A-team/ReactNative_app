import { ComparisonSelectTrigger } from "./ComparisonSelect";

type BasisSelectProps = {
  basis: string;
  expanded: boolean;
  onPress: () => void;
};

export function BasisSelect({ basis, expanded, onPress }: BasisSelectProps) {
  return (
    <ComparisonSelectTrigger
      label={`${basis} 기준`}
      accessibilityLabel={`비교 기준량, ${basis} 기준`}
      expanded={expanded}
      onPress={onPress}
      soft
    />
  );
}

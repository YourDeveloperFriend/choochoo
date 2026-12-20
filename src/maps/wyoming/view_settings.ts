import { WyomingRules } from "./rules";
import { WyomingMapSettings } from "./settings";
import { MapViewSettings } from "../view_settings";
import { LocoDiscCell } from "./player_stats";
import { VariantConfig } from "../../api/variant_config";
import { WyomingVariantConfig } from "./variant_config";
import { WyomingVariantEditor } from "./variant_editor";

export class WyomingViewSettings
  extends WyomingMapSettings
  implements MapViewSettings
{
  getMapRules = WyomingRules;

  getInitialVariantConfig(): VariantConfig {
    return { equality: false };
  }

  getVariantConfigEditor = WyomingVariantEditor;

  getVariantString(variant: VariantConfig): string[] | undefined {
    return (variant as WyomingVariantConfig).equality
      ? ["Equality"]
      : undefined;
  }

  getPlayerStatColumns() {
    return [
      {
        header: "Loco Discs",
        cell: LocoDiscCell,
      },
    ];
  }
}

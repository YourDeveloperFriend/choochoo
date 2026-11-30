import { DenmarkRules } from "./rules";
import { DenmarkMapSettings } from "./settings";
import { MapViewSettings } from "../view_settings";
import { DenmarkRivers } from "./rivers";
import { Phase } from "../../engine/state/phase";
import { InstantProductionMoveGoodsActionSummary } from "../../modules/instant_production/instant_production_view";
import * as styles from "./denmark.module.css";
import { FJORD_STYLE } from "./grid";

export class DenmarkViewSettings
  extends DenmarkMapSettings
  implements MapViewSettings
{
  publisher = {
    name: "Neon Comet Games",
    role: "Published by",
    logoSrc: "/static/ncg_logo.svg",
    purchaseUrl: "https://neoncometgames.com/product/spring-2026-aos-set/",
  };
  getMapRules = DenmarkRules;
  getTexturesLayer = DenmarkRivers;

  getLandStyles = () => ({
    [FJORD_STYLE]: styles.fjord,
  });

  getActionSummary(phase: Phase) {
    if (phase === Phase.MOVING) {
      return InstantProductionMoveGoodsActionSummary;
    }
  }
}

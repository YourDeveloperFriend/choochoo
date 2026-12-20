import { DenmarkRules } from "./rules";
import { DenmarkMapSettings } from "./settings";
import { MapViewSettings } from "../view_settings";
import { DenmarkRivers } from "./rivers";
import { Phase } from "../../engine/state/phase";
import { InstantProductionMoveGoodsActionSummary } from "../../modules/instant_production/instant_production_view";
import * as styles from "./denmark.module.css";
import { FJORD_STYLE } from "./grid";
import {
  NeonCometGamesLogo,
  NeonCometGamesNote,
} from "../../client/game/credits";

const PURCHASE_URL = "https://neoncometgames.com/product/spring-2026-aos-set/";

export class DenmarkViewSettings
  extends DenmarkMapSettings
  implements MapViewSettings
{
  getPublisherLogo() {
    return <NeonCometGamesLogo purchaseUrl={PURCHASE_URL} />;
  }
  infoNotes = [
    <NeonCometGamesNote key="publisher" purchaseUrl={PURCHASE_URL}>
      Published by Neon Comet Games.
    </NeonCometGamesNote>,
  ];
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

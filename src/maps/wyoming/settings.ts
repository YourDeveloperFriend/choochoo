import {
  JACK,
  JUICE,
  MapSettings,
  PlayerCountRating,
  ReleaseStage,
  Rotation,
} from "../../engine/game/map_settings";
import { Module } from "../../engine/module/module";
import { Action } from "../../engine/state/action";
import { AvailableActionsModule } from "../../modules/available_actions";
import { WyomingActionNamingProvider } from "./actions";
import { WyomingBuildAction } from "./build";
import { WyomingGoodsGrowthPhase } from "./goods_growth";
import { map } from "./grid";
import { WyomingAllowedActions, WyomingMoveHelper } from "./locomotive";
import { WyomingMoveAction } from "./move";
import { WyomingRoundEngine } from "./round";
import { WyomingGoodsHelper, WyomingProductionAction } from "./production";
import { WyomingStarter } from "./starter";
import { WyomingTurnOrderPhase } from "./turn_order";
import { WyomingTurnOrderHelper } from "./turn_order_helper";
import { WyomingVariantConfig } from "./variant_config";

export class WyomingMapSettings implements MapSettings {
  readonly key = "wyoming";
  readonly name = "Wyoming";
  readonly designer = "Justin Szczepanski";
  readonly implementerId = JACK;
  readonly minPlayers = 2;
  readonly maxPlayers = 3;

  readonly playerCountRatings = {
    1: PlayerCountRating.NOT_SUPPORTED,
    2: PlayerCountRating.NO_DATA,
    3: PlayerCountRating.NO_DATA,
    4: PlayerCountRating.NOT_SUPPORTED,
    5: PlayerCountRating.NOT_SUPPORTED,
    6: PlayerCountRating.NOT_SUPPORTED,
    7: PlayerCountRating.NOT_SUPPORTED,
    8: PlayerCountRating.NOT_SUPPORTED,
  };
  readonly startingGrid = map;
  readonly rotation = Rotation.COUNTER_CLOCKWISE;
  readonly stage = ReleaseStage.DEVELOPMENT;
  readonly variantConfig = WyomingVariantConfig;
  readonly developmentAllowlist = [JACK, JUICE];

  getOverrides() {
    return [
      WyomingRoundEngine,
      WyomingGoodsGrowthPhase,
      WyomingAllowedActions,
      WyomingBuildAction,
      WyomingMoveHelper,
      WyomingActionNamingProvider,
      WyomingMoveAction,
      WyomingStarter,
      WyomingTurnOrderPhase,
      WyomingTurnOrderHelper,
      WyomingProductionAction,
      WyomingGoodsHelper,
    ];
  }

  getModules(): Module[] {
    return [new AvailableActionsModule({ remove: [Action.TURN_ORDER_PASS] })];
  }
}

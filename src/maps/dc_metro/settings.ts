import {
  KAOSKODY,
  MapSettings,
  ReleaseStage,
  PlayerCountRating,
} from "../../engine/game/map_settings";
import { Module } from "../../engine/module/module";
import { TurnLengthModule } from "../../modules/turn_length";
import { DcMetroActionNamingProvider } from "./actions";
import { map } from "./grid";
import { DCMoveAction, DCMoveValidator } from "./move";
import { DcMoveInterceptor } from "./move_interceptor";
import { DCSelectAction, DCSelectActionPhase } from "./production";
import {
  DCMetroBidAction,
  DCMetroPassAction,
  DCMetroTurnOrderPhase,
  DCMetroTurnOrderHelper,
} from "./turn_order";

export class DCMetroMapSettings implements MapSettings {
  readonly key = "dc-metro";
  readonly name = "D.C. Metro";
  readonly designer = "Dylan D. Phillips";
  readonly implementerId = KAOSKODY;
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
  readonly stage = ReleaseStage.ALPHA;

  getOverrides() {
    return [
      DcMetroActionNamingProvider,
      DCMetroTurnOrderPhase,
      DCMetroBidAction,
      DCMetroPassAction,
      DCMetroTurnOrderHelper,
      DCSelectActionPhase,
      DCSelectAction,
      DCMoveValidator,
      DCMoveAction,
      DcMoveInterceptor,
    ];
  }

  getModules(): Array<Module> {
    return [
      new TurnLengthModule({
        turnLength: 8,
      }),
    ];
  }
}

import { Set } from "immutable";
import { z } from "zod";
import { injectState } from "../../engine/framework/execution_context";
import { MapKey } from "../../engine/framework/key";
import { injectInitialPlayerCount } from "../../engine/game/state";
import { MoveData } from "../../engine/move/move";
import { MoveHelper } from "../../engine/move/helper";
import { AllowedActions } from "../../engine/select_action/allowed_actions";
import { Action } from "../../engine/state/action";
import { PlayerColorZod, PlayerData } from "../../engine/state/player";

export const WyomingLocoDiscs = new MapKey(
  "WyomingLocoDiscs",
  PlayerColorZod.parse,
  z.number().parse,
);

/** The locomotive special action is not available with two players. */
export class WyomingAllowedActions extends AllowedActions {
  private readonly playerCount = injectInitialPlayerCount();

  getActions(): Set<Action> {
    const actions = super.getActions();
    return this.playerCount() === 2
      ? actions.remove(Action.LOCOMOTIVE)
      : actions;
  }
}

export class WyomingMoveHelper extends MoveHelper {
  private readonly locoDiscs = injectState(WyomingLocoDiscs);

  isWithinLocomotive(player: PlayerData, moveData: MoveData): boolean {
    const bonusLocoDiscs = this.locoDiscs().get(player.color) ?? 0;
    return moveData.path.length <= this.getLocomotive(player) + bonusLocoDiscs;
  }
}

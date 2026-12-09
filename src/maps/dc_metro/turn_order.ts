import { assert } from "../../utils/validate";
import { inject, injectState } from "../../engine/framework/execution_context";
import { ActionProcessor } from "../../engine/game/action";
import { AutoActionManager } from "../../engine/game/auto_action_manager";
import { Log } from "../../engine/game/log";
import { ROUND } from "../../engine/game/round";
import {
  injectInitialPlayerCount,
  injectPlayerAction,
  TURN_ORDER,
} from "../../engine/game/state";
import { Action } from "../../engine/state/action";
import { BidAction, BidData } from "../../engine/turn_order/bid";
import { PassAction } from "../../engine/turn_order/pass";
import { TurnOrderHelper } from "../../engine/turn_order/helper";
import { ActionBundle } from "../../engine/game/phase_module";
import { TurnOrderPhase } from "../../engine/turn_order/phase";
import { TURN_ORDER_STATE } from "../../engine/turn_order/state";

export class DCMetroTurnOrderPhase extends TurnOrderPhase {
  private readonly playerCount = injectInitialPlayerCount();
  private readonly round = injectState(ROUND);
  private readonly turnOrderPass = injectPlayerAction(Action.TURN_ORDER_PASS);

  onStart(): void {
    super.onStart();
    if (this.playerCount() === 2 && this.round() > 1) {
      const [first, second] = this.turnOrder();
      const passPlayer = this.turnOrderPass();
      this.turnOrder.set(
        passPlayer == null
          ? [second, first]
          : [passPlayer.color, passPlayer.color === first ? second : first],
      );
    }
  }

  forcedAction(): ActionBundle<object> | undefined {
    if (this.playerCount() !== 2) {
      return super.forcedAction();
    }

    const hasBid = Object.values(this.turnOrderState().previousBids).some(
      (bid) => bid > 0,
    );
    if (this.currentPlayer().money < 5 || hasBid) {
      return { action: PassAction, data: {} };
    }
    return undefined;
  }

  onEnd(): void {
    if (this.playerCount() !== 2) {
      super.onEnd();
      return;
    }

    const [first, second] = this.turnOrder();
    const winningBid = this.turnOrder().find(
      (color) => this.turnOrderState().previousBids[color] === 5,
    );
    super.onEnd();
    this.turnOrder.set(
      winningBid == null
        ? [first, second]
        : [winningBid, winningBid === first ? second : first],
    );
  }
}

/** DC's two player auction allows one $5 bid from each player. */
export class DCMetroBidAction
  extends BidAction
  implements ActionProcessor<BidData>
{
  private readonly playerCount = injectInitialPlayerCount();

  validate({ bid }: BidData): void {
    if (this.playerCount() !== 2) {
      return super.validate({ bid });
    }
    assert(bid === 5, "must bid $5");
    assert(this.currentPlayer().money >= 5, "cannot afford bid");
    assert(
      this.turnOrderState().previousBids[this.currentPlayer().color] == null,
      "can only bid once",
    );
  }

  process({ bid }: BidData): boolean {
    if (this.playerCount() !== 2) {
      return super.process({ bid });
    }
    this.log.currentPlayer("bids $5");
    this.turnOrderState.update((state) => {
      state.previousBids[this.currentPlayer().color] = 5;
    });
    return true;
  }
}

export class DCMetroPassAction extends PassAction {
  private readonly playerCount = injectInitialPlayerCount();
  private readonly turnOrder = injectState(TURN_ORDER);
  private readonly turnOrderState = injectState(TURN_ORDER_STATE);
  private readonly log = inject(Log);
  private readonly autoActionManager = inject(AutoActionManager);

  process(): boolean {
    const state = this.turnOrderState();
    const isInitialFirstPlayerPass =
      this.playerCount() === 2 &&
      this.currentPlayer().color === this.turnOrder()[0] &&
      Object.keys(state.previousBids).length === 0;

    if (!isInitialFirstPlayerPass) {
      return super.process({});
    }

    this.log.currentPlayer("passes");
    this.turnOrderState.update((turnOrderState) => {
      turnOrderState.previousBids[this.currentPlayer().color] = 0;
    });
    this.autoActionManager.mutate(
      this.currentPlayer().playerId,
      (autoAction) => {
        autoAction.bidUntil = undefined;
      },
    );
    return true;
  }
}

export class DCMetroTurnOrderHelper extends TurnOrderHelper {
  private readonly playerCount = injectInitialPlayerCount();

  getMinBid(): number {
    return this.playerCount() === 2 ? 5 : super.getMinBid();
  }
}

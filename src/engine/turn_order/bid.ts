import { z } from "zod";
import { assert, isPositiveInteger } from "../../utils/validate";
import { inject, injectState } from "../framework/execution_context";
import { ActionProcessor } from "../game/action";
import { Log } from "../game/log";
import { injectCurrentPlayer } from "../game/state";
import { TurnOrderHelper } from "./helper";
import { TURN_ORDER_STATE } from "./state";

export const BidData = z.object({ bid: z.number().refine(isPositiveInteger) });
export type BidData = z.infer<typeof BidData>;

export class BidAction implements ActionProcessor<BidData> {
  static readonly action = "bid";
  protected readonly turnOrderState = injectState(TURN_ORDER_STATE);
  protected readonly currentPlayer = injectCurrentPlayer();
  protected readonly helper = inject(TurnOrderHelper);
  protected readonly log = inject(Log);

  readonly assertInput = BidData.parse;
  validate({ bid }: BidData): void {
    const minBid = this.helper.getMinBid();
    assert(bid >= minBid, "must bid more than another person");
    assert(this.currentPlayer().money >= bid, "cannot afford bid");
  }

  process({ bid }: BidData): boolean {
    this.log.currentPlayer(`bids ${bid}`);
    this.turnOrderState.update((prev) => {
      prev.previousBids[this.currentPlayer().color] = bid;
    });
    return true;
  }
}

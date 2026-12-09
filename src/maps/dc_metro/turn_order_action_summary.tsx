import { Button } from "semantic-ui-react";
import { Bid } from "../../client/game/action_summary";
import { Username } from "../../client/components/username";
import { useAction, useEmptyAction } from "../../client/services/action";
import {
  useActiveGameState,
  useInject,
  useInjectedState,
} from "../../client/utils/injection_context";
import { injectInitialPlayerCount } from "../../engine/game/state";
import { CURRENT_PLAYER, TURN_ORDER } from "../../engine/game/state";
import { BidAction } from "../../engine/turn_order/bid";
import { PassAction } from "../../engine/turn_order/pass";

export function DCMetroTurnOrderActionSummary() {
  const playerCount = useInject(() => injectInitialPlayerCount()(), []);
  return playerCount === 2 ? <TwoPlayerSummary /> : <Bid />;
}

function TwoPlayerSummary() {
  const currentPlayer = useActiveGameState(CURRENT_PLAYER);
  const turnOrder = useInjectedState(TURN_ORDER);
  const {
    canEmit,
    canEmitUserId,
    emit: emitBid,
    isPending: bidIsPending,
  } = useAction(BidAction);
  const { emit: emitPass, isPending: passIsPending } =
    useEmptyAction(PassAction);

  if (canEmitUserId == null) {
    return <></>;
  }
  if (!canEmit) {
    return (
      <div>
        <Username userId={canEmitUserId} /> must choose the turn order.
      </div>
    );
  }

  const isFirst = turnOrder[0] === currentPlayer;
  const isPending = bidIsPending || passIsPending;

  return (
    <div>
      <p>
        {isFirst
          ? "Pay $5 to go first. If you pass, the other player will have the option to pay $5 to go first."
          : "Pay $5 to go first. If you pass, the other player will go first for free."}
      </p>
      <Button primary disabled={isPending} onClick={() => emitBid({ bid: 5 })}>
        Pay $5 to go first
      </Button>
      <Button negative disabled={isPending} onClick={emitPass}>
        Pass
      </Button>
    </div>
  );
}

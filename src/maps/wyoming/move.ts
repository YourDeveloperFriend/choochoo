import { injectState } from "../../engine/framework/execution_context";
import { MoveAction, MoveData } from "../../engine/move/move";
import { WyomingLocoDiscs } from "./locomotive";

export class WyomingMoveAction extends MoveAction {
  private readonly locoDiscs = injectState(WyomingLocoDiscs);

  process(action: MoveData): boolean {
    const result = super.process(action);

    const currentPlayer = this.currentPlayer();
    const excessLoco =
      action.path.length - this.moveHelper.getLocomotive(currentPlayer);
    if (excessLoco > 0) {
      this.locoDiscs.update((discs) => {
        discs.set(
          currentPlayer.color,
          (discs.get(currentPlayer.color) ?? 0) - excessLoco,
        );
      });
      this.log.currentPlayer(`spends ${excessLoco} loco discs`);
    }
    return result;
  }
}

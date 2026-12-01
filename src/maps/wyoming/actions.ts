import { Action, ActionNamingProvider } from "../../engine/state/action";

export class WyomingActionNamingProvider extends ActionNamingProvider {
  getActionDescription(action: Action): string {
    switch (action) {
      case Action.FIRST_MOVE:
        return "Go first during the Move Goods step. Next turn, you only need to match the current highest bid (rather than exceed it) in the turn order auction.";
      default:
        return super.getActionDescription(action);
    }
  }
}

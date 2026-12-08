import { Action, ActionNamingProvider } from "../../engine/state/action";

export class DcMetroActionNamingProvider extends ActionNamingProvider {
  getActionDescription(action: Action): string {
    if (action === Action.PRODUCTION) {
      return "Immediately draw two white cubes and distribute them onto any towns or cities. Additionally, before the Goods Growth step, draw two cubes and place them on the Goods Growth chart.";
    }
    return super.getActionDescription(action);
  }
}

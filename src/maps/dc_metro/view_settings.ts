import { MapViewSettings } from "../view_settings";
import { DCMetroMoveInterceptorModal } from "./move_intercept_modal";
import { useProductionClick } from "./production_click";
import { DCMetroRivers } from "./rivers";
import { DCMetroRules } from "./rules";
import { DCMetroMapSettings } from "./settings";
import { DCMetroTurnOrderActionSummary } from "./turn_order_action_summary";
import { Phase } from "../../engine/state/phase";

export class DCMetroViewSettings
  extends DCMetroMapSettings
  implements MapViewSettings
{
  getMapRules = DCMetroRules;
  getActionSummary(phase: Phase) {
    if (phase === Phase.TURN_ORDER) {
      return DCMetroTurnOrderActionSummary;
    }
  }
  useOnMapClick = useProductionClick;
  moveInterceptModal = DCMetroMoveInterceptorModal;
  getTexturesLayer = DCMetroRivers;
}

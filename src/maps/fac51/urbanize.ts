import { UrbanizeAction, UrbanizeData } from "../../engine/build/urbanize";
import { injectState } from "../../engine/framework/execution_context";
import { NEW_CITY_SUPPLY } from "./state";

export class Fac51UrbanizeAction extends UrbanizeAction {
  private readonly newCitySupply = injectState(NEW_CITY_SUPPLY);

  process(data: UrbanizeData): boolean {
    const endOfTurn = super.process(data);
    const remaining = this.newCitySupply() - 1;
    this.newCitySupply.set(remaining);
    this.availableCities.set(
      remaining > 0 ? [{ color: [], goods: [], onRoll: [] }] : [],
    );
    this.gridHelper.update(data.coordinates, (city) => {
      city.goods = [];
    });
    return endOfTurn;
  }
}

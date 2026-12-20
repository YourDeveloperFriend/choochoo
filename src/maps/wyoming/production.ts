import { inject } from "../../engine/framework/execution_context";
import { GameMemory } from "../../engine/game/game_memory";
import { GoodsHelper } from "../../engine/goods_growth/helper";
import {
  ProductionAction,
  ProductionData,
} from "../../engine/goods_growth/production";
import { City } from "../../engine/map/city";
import { assert } from "../../utils/validate";
import { WyomingVariantConfig } from "./variant_config";

export class WyomingProductionAction extends ProductionAction {
  private readonly gameMemory = inject(GameMemory);

  validate(data: ProductionData): void {
    if (this.gameMemory.getVariant(WyomingVariantConfig.parse).equality) {
      assert(!data.urbanized, {
        invalidInput:
          "cannot place goods in the new cities section in the equality variant",
      });
    }
    super.validate(data);
  }
}

export class WyomingGoodsHelper extends GoodsHelper {
  private readonly gameMemory = inject(GameMemory);

  isAtCapacity(city: City): boolean {
    if (
      city.isUrbanized() &&
      this.gameMemory.getVariant(WyomingVariantConfig.parse).equality
    ) {
      return true;
    }
    return super.isAtCapacity(city);
  }
}

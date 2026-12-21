import { inject, injectState } from "../../engine/framework/execution_context";
import { GameMemory } from "../../engine/game/game_memory";
import { draw, GameStarter } from "../../engine/game/starter";
import { CityGroup } from "../../engine/state/city_group";
import { OnRoll } from "../../engine/state/roll";
import { WyomingVariantConfig } from "./variant_config";
import { WyomingLocoDiscs } from "./locomotive";
import { Good } from "../../engine/state/good";
import { SpaceType } from "../../engine/state/location_type";
import { SpaceData } from "../../engine/state/space";

export class WyomingStarter extends GameStarter {
  private readonly locoDiscs = injectState(WyomingLocoDiscs);
  private readonly gameMemory = inject(GameMemory);

  private isEquality(): boolean {
    return !!this.gameMemory.getVariant(WyomingVariantConfig.parse).equality;
  }

  protected startingBag(): Good[] {
    const bag = super.startingBag();
    if (this.isEquality()) {
      return bag.filter((good) => good !== Good.BLACK);
    }
    return bag;
  }

  getAvailableCities(): Array<[Good | Good[], CityGroup, OnRoll]> {
    if (this.isEquality()) {
      return [
        [Good.RED, CityGroup.WHITE, 3],
        [Good.BLUE, CityGroup.WHITE, 4],
        [Good.RED, CityGroup.WHITE, 5],
        [Good.BLUE, CityGroup.WHITE, 6],
        [Good.YELLOW, CityGroup.BLACK, 1],
        [Good.PURPLE, CityGroup.BLACK, 2],
        [Good.YELLOW, CityGroup.BLACK, 3],
        [Good.PURPLE, CityGroup.BLACK, 4],
      ];
    }
    return super.getAvailableCities();
  }

  protected onStartGame(): void {
    super.onStartGame();
    this.locoDiscs.initState(
      new Map(this.turnOrder().map((color) => [color, 0])),
    );
  }

  protected drawCubesFor(
    bag: Good[],
    location: SpaceData,
    playerCount: number,
  ): SpaceData {
    // At 3p (or always in the equality variant), add a cube to every town
    if (playerCount === 3 || this.isEquality()) {
      if (location.type !== SpaceType.CITY && location.townName != null) {
        return { ...location, goods: draw(1, bag) };
      }
    }
    return super.drawCubesFor(bag, location, playerCount);
  }

  protected numCubesForAvailableCity(): number {
    const playerCount = this.players().length;
    if (playerCount === 2) {
      return 1;
    }
    if (this.isEquality()) {
      return 2;
    }
    return 0;
  }

  protected getGoodsGrowthGoodsFor(
    bag: Good[],
    _cityColor: Good | Good[],
    urbanized: boolean,
    playerCount: number,
  ): Array<undefined | Good> {
    if (urbanized && this.isEquality()) {
      return [];
    }
    if (playerCount === 2) {
      return draw(urbanized ? 0 : 2, bag);
    }
    return draw(urbanized ? 1 : 3, bag);
  }
}

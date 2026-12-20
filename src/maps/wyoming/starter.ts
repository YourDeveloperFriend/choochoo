import { injectState } from "../../engine/framework/execution_context";
import { draw, GameStarter } from "../../engine/game/starter";
import { WyomingLocoDiscs } from "./locomotive";
import { Good } from "../../engine/state/good";
import { SpaceType } from "../../engine/state/location_type";
import { SpaceData } from "../../engine/state/space";

export class WyomingStarter extends GameStarter {
  private readonly locoDiscs = injectState(WyomingLocoDiscs);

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
    // At 3p, add a cube to every town
    if (playerCount === 3) {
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
    return 0;
  }

  protected getGoodsGrowthGoodsFor(
    bag: Good[],
    _cityColor: Good | Good[],
    urbanized: boolean,
    playerCount: number,
  ): Array<undefined | Good> {
    if (playerCount === 2) {
      return draw(urbanized ? 0 : 2, bag);
    }
    return draw(urbanized ? 1 : 3, bag);
  }
}

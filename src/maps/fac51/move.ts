import { inject, injectState } from "../../engine/framework/execution_context";
import { PlayerHelper, ScoreBreakdownKey } from "../../engine/game/player";
import { injectGrid } from "../../engine/game/state";
import { City } from "../../engine/map/city";
import { MoveHelper } from "../../engine/move/helper";
import { MoveInterceptor } from "../../engine/move/interceptor";
import { MoveAction, MoveData } from "../../engine/move/move";
import { MoveValidator } from "../../engine/move/validator";
import { allGoods, Good } from "../../engine/state/good";
import { PlayerData } from "../../engine/state/player";
import { peek } from "../../utils/functions";
import { assert } from "../../utils/validate";
import { isDelivery, MANIFEST, MANIFEST_PENALTIES } from "./state";

export class Fac51MoveHelper extends MoveHelper {
  private readonly grid = injectGrid();

  canSkipDelivery(): boolean {
    return true;
  }

  canDeliverTo(city: City, good: Good): boolean {
    return !isDelivery(city) && !city.getGoods().includes(good);
  }

  canMoveThrough(city: City): boolean {
    // Missing colours may be skipped, subject to the Manifest limit in the validator.
    return !isDelivery(city);
  }

  skippedCities(action: MoveData): number {
    return action.path.slice(0, -1).filter((step) => {
      const city = this.grid().get(step.endingStop);
      return city instanceof City && this.canDeliverTo(city, action.good);
    }).length;
  }
}

export class Fac51MoveInterceptor extends MoveInterceptor {
  private readonly helper = inject(Fac51MoveHelper);

  shouldInterceptMove(move: MoveData): boolean {
    return this.helper.skippedCities(move) > 0;
  }
}

export class Fac51MoveValidator extends MoveValidator {
  private readonly manifest = injectState(MANIFEST);
  private readonly facHelper = inject(Fac51MoveHelper);

  validatePartial(player: PlayerData, action: MoveData): void {
    const origin = this.grid().get(action.startingCity);
    assert(origin instanceof City && isDelivery(origin), {
      invalidInput: "Goods must start at a Deliveries space",
    });
    super.validatePartial(player, action);
    assert(
      (this.manifest().get(player.color) ?? 0) +
        this.facHelper.skippedCities(action) <
        MANIFEST_PENALTIES.length,
      { invalidInput: "This delivery exceeds the six-level Manifest chart" },
    );
  }
}

export class Fac51MoveAction extends MoveAction {
  private readonly manifest = injectState(MANIFEST);
  private readonly facHelper = inject(Fac51MoveHelper);

  process(action: MoveData): boolean {
    const skipped = this.facHelper.skippedCities(action);
    const markerGoods = [...this.grid().get(action.startingCity)!.getGoods()];
    // Base processing pays each link's owner. Restore the reusable marker immediately.
    super.process(action);
    this.gridHelper.update(action.startingCity, (space) => {
      space.goods = markerGoods;
    });
    if (skipped > 0) {
      this.manifest.update((levels) => {
        levels.set(
          this.currentPlayer().color,
          (levels.get(this.currentPlayer().color) ?? 0) + skipped,
        );
      });
      this.log.currentPlayer(
        `skips ${skipped} assembly station(s), advancing ${skipped} Manifest level(s)`,
      );
    }
    const destination = peek(action.path).endingStop;
    this.gridHelper.update(destination, (space) => {
      assert(space.goods != null);
      space.goods.push(action.good);
      if ([...allGoods].every((good) => space.goods!.includes(good))) {
        space.goods = [];
        this.log.log(
          `${this.grid().displayName(destination)} completes its assembly and is emptied`,
        );
      }
    });
    return true;
  }

  protected returnToBag(): void {
    // Goods come from the colour supply and remain at the assembly station.
  }
}

export class Fac51PlayerHelper extends PlayerHelper {
  private readonly manifest = injectState(MANIFEST);

  manifestLevel(player: PlayerData): number {
    return this.manifest.getOr(new Map()).get(player.color) ?? 0;
  }

  getScoreBreakdown(player: PlayerData): Map<ScoreBreakdownKey, number> {
    const breakdown = super.getScoreBreakdown(player);
    breakdown.set(
      "Manifest penalty",
      -MANIFEST_PENALTIES[this.manifestLevel(player)],
    );
    return breakdown;
  }
}

import { injectState } from "../../engine/framework/execution_context";
import { BuildAction, BuildData } from "../../engine/build/build";
import { Land } from "../../engine/map/location";
import { WyomingLocoDiscs } from "./locomotive";

/** Initially building in a town hex immediately gains the builder a loco disc. */
export class WyomingBuildAction extends BuildAction {
  private readonly locoDiscs = injectState(WyomingLocoDiscs);

  process(data: BuildData): boolean {
    const before = this.gridHelper.lookup(data.coordinates);
    const isInitialTownBuild =
      before instanceof Land && before.hasTown() && !before.hasTile();
    const result = super.process(data);
    if (isInitialTownBuild) {
      const color = this.currentPlayer().color;
      this.locoDiscs.update((discs) => {
        discs.set(color, (discs.get(color) ?? 0) + 1);
      });
      this.log.currentPlayer("gains a loco disc for building in a town");
    }
    return result;
  }
}

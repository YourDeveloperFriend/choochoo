import z from "zod";
import { Key, MapKey } from "../../engine/framework/key";
import { City } from "../../engine/map/city";
import { Grid } from "../../engine/map/grid";
import { PlayerColorZod } from "../../engine/state/player";

export const MANIFEST = new MapKey(
  "fac51Manifest",
  PlayerColorZod.parse,
  z.number().int().nonnegative().parse,
);
export const MANIFEST_PENALTIES = [0, 1, 3, 6, 10, 15, 21] as const;
export const NEW_CITY_SUPPLY = new Key("fac51NewCitySupply", {
  parse: z.number().int().nonnegative().parse,
});

export function isDelivery(city: City): boolean {
  return city.data.mapSpecific?.delivery === true;
}

// Printed clockwise order, starting at the upper-right delivery space.
const CLOCKWISE_DELIVERY_NAMES = [5, 3, 2, 1, 4, 6].map(
  (number) => `Deliveries ${number}`,
);

export function getDeliveryCities(grid: Grid): City[] {
  return grid
    .cities()
    .filter(isDelivery)
    .sort(
      (a, b) =>
        CLOCKWISE_DELIVERY_NAMES.indexOf(a.name() ?? "") -
        CLOCKWISE_DELIVERY_NAMES.indexOf(b.name() ?? ""),
    );
}

import { GameKey } from "../../api/game_key";
import { VariantConfig } from "../../api/variant_config";
import { ViewRegistry } from "../../maps/view_registry";
import { Username } from "../components/username";
import { useMemo, useState } from "react";
import { Grid } from "../../engine/map/grid";
import { HexGrid } from "../grid/hex_grid";
import * as React from "react";
import { useLocalStorage } from "../services/local_storage";
import styles from "./credits.module.css";
import { River, RiverDots, RiverEditor, RiverPath } from "./river_editor";

export function MapInfo({
  gameKey,
  variant,
}: {
  gameKey: GameKey;
  variant: VariantConfig;
}) {
  const selectedMap = ViewRegistry.singleton.get(gameKey);
  const Rules = selectedMap.getMapRules;
  return (
    <div className={styles.mapInfo}>
      {selectedMap.getPublisherLogo?.()}
      <h2>{selectedMap.name}</h2>
      <p>Details:</p>
      <ul>
        {selectedMap.bestAt && <li>Best at: {selectedMap.bestAt} players</li>}
        {selectedMap.recommendedPlayerCount && (
          <li>Recommended: {selectedMap.recommendedPlayerCount} players</li>
        )}
        <li>
          Supports: {selectedMap.minPlayers}
          {selectedMap.minPlayers === selectedMap.maxPlayers
            ? ""
            : `-${selectedMap.maxPlayers}`}{" "}
          players
        </li>
        <li>Designer: {selectedMap.designer}</li>
        {selectedMap.implementerId != null && (
          <li>
            Choo Choo Games implementation by:{" "}
            <Username useLink userId={selectedMap.implementerId} />
          </li>
        )}
        {selectedMap.infoNotes?.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
      <h3>Rules</h3>
      <Rules variant={variant} />
    </div>
  );
}

export function MapGridPreview({
  gameKey,
  showRiverEditor,
}: {
  gameKey: GameKey;
  showRiverEditor?: boolean;
}) {
  const [riverPath, setRiverPath] = useLocalStorage<RiverPath | undefined>(
    "riverPath",
  );
  const [riverEditorExpanded, setRiverEditorExpanded] = useState(false);

  const selectedMap = useMemo(() => {
    return ViewRegistry.singleton.get(gameKey);
  }, [gameKey]);

  const grid = useMemo(() => {
    return Grid.fromData(
      selectedMap,
      selectedMap.startingGrid,
      selectedMap.interCityConnections ?? [],
    );
  }, [selectedMap]);

  if (!grid) {
    return null;
  }

  return (
    <>
      {showRiverEditor && (
        <details
          open={riverEditorExpanded}
          onToggle={(event) => setRiverEditorExpanded(event.currentTarget.open)}
        >
          <summary>River editor</summary>
          <RiverEditor path={riverPath} setRiverPath={setRiverPath} />
        </details>
      )}
      <HexGrid
        key={gameKey}
        gameKey={gameKey}
        rotation={selectedMap.rotation}
        grid={grid}
        fullMapVersion={true}
      >
        {showRiverEditor && riverEditorExpanded && (
          <>
            <River path={riverPath} />
            <RiverDots path={riverPath} setRiverPath={setRiverPath} />
          </>
        )}
      </HexGrid>
    </>
  );
}

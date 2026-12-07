import * as React from "react";
import { Button, Header, Modal, ModalContent } from "semantic-ui-react";
import { useAction } from "../../client/services/action";
import { useUndoAction } from "../../client/services/game";
import {
  GOLDSMITH_VARIANT_BONUS_INCOME,
  GOLDSMITH_VARIANT_NO_MINING_EXPERTISE,
  MinasGeraesPickGoldsmithVariantAction,
} from "./action_selection";
import { SpecialActionSelector } from "../../client/game/action_summary";

export function SpecialActionSelectorSummary() {
  return (
    <>
      <SpecialActionSelector />
      <PickGoldsmithVariantModal />
    </>
  );
}

function PickGoldsmithVariantModal() {
  const { emit, canEmit } = useAction(MinasGeraesPickGoldsmithVariantAction);
  const { undo, canUndo, isPending } = useUndoAction();
  if (!canEmit) {
    return <></>;
  }

  return (
    <Modal open={true}>
      <Header>Perform Instant Production</Header>
      <ModalContent>
        <p>Pick the benefit for Goldsmith:</p>
        <p>
          <Button
            primary
            onClick={() =>
              emit({ goldsmithVariant: GOLDSMITH_VARIANT_NO_MINING_EXPERTISE })
            }
          >
            Deliver gold without spending mining expertise
          </Button>
        </p>
        <p>
          <Button
            secondary
            onClick={() =>
              emit({ goldsmithVariant: GOLDSMITH_VARIANT_BONUS_INCOME })
            }
          >
            Receive one additional income for each gold delivered this round
          </Button>
        </p>
        {canUndo && (
          <p>
            <Button negative disabled={isPending} onClick={undo}>
              Cancel
            </Button>
          </p>
        )}
      </ModalContent>
    </Modal>
  );
}

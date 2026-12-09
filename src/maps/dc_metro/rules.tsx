export function DCMetroRules() {
  return (
    <div>
      <p>Same as base game with the following changes:</p>
      <ul>
        <li>
          <b>Production Action:</b> in addition to the normal production special
          action, immediately place two white cubes in any town or city (the
          same or different ones). White cubes cannot be delivered, but aid in
          keeping with the next rule.
        </li>
        <li>
          <b>Moving goods:</b> you will need to drop off a cube at every stop
          along your move goods action, using cubes from the originating city.
          For example, if you move a good three steps, then you will need to
          take two additional cubes from the home location, and drop one off at
          each intervening stop. You cannot make a delivery if you cannot meet
          this requirement. The color of the intermediate cubes is irrelevant.
          ChooChoo note: make your delivery first, then you will be asked to
          choose which goods are dropped off along the way.
        </li>
        <li>
          <b>National Airport: </b>receives all goods from the dark side of the
          goods growth table, in addition to the white 1 (this is not rendered).
        </li>
        <li>
          <b>Game Length:</b> 8 turns.
        </li>
        <li>
          <p>
            <b>Two Player Rules:</b> For a two player game, on every turn but
            the first, turn order is swapped between the two players at the
            beginning of the turn order phase. Then, the first player has the
            option of paying $5 to be first player. If the first player cannot
            or chooses not to pay $5, the second player has the option of paying
            $5 to become first player. If the second player cannot or chooses
            not to, then the first player stays first player for free.
          </p>
          <p>
            The Turn Order Pass special action causes the player who has it to
            be treated as the first player during the next turn order phase,
            rather than the order of the players swapping. This player still
            needs to pay $5 to stay first player, or else the option passes to
            the other player as usual.
          </p>
        </li>
      </ul>
    </div>
  );
}

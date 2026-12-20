export function WyomingRules() {
  return (
    <div>
      <p>Same as base game with the following changes:</p>
      <ul>
        <li>
          The game lasts 8 rounds with 2 players, or 6 rounds with 3 players.
        </li>
        <li>
          Build Track: plains cost $2, mountains cost $4. When a player
          initially builds in a town hex they immediately gain a loco token from
          the supply.
        </li>
        <li>
          Goods Growth: roll 4 dice on each side with 2 players, or 6 dice on
          each side with 3 players.
        </li>
        <li>Turn Order Pass is not available.</li>
        <li>
          Urbanization: You may place a new city tile at any time during your
          build. You may urbanize a town that you built this turn (effectively
          spending money and one of your builds to gain a loco token).
        </li>
        <li>
          First Move &amp; Turn Order Match: the player who selects First Move
          may match, rather than exceed, the current highest bid when bidding in
          the following turn&apos;s turn order auction. Other players must still
          bid after a match.
        </li>
        <li>
          Loco discs may be spent to temporarily extend a delivery by one link
          each; this happens automatically whenever a delivery exceeds your
          locomotive value, as long as you have enough loco discs to cover the
          difference. Loco discs cannot be used for anything else.
        </li>
        <li>
          (Two players only) The winner of each turn order auction immediately
          gains a free loco disc.
        </li>
        <li>
          (Two players only) The locomotive special action is not available.
        </li>
        <li>
          <p>
            <b>Equality Variant:</b> Remove all the black new city cities and
            black cubes from the game. Instead there will be two each of the
            non-black new cities available.
          </p>
          <p>
            During the production action you cannot place cubes in the new
            cities section of the goods growth display (only on starting
            cities).
          </p>
          <p>
            Equality Variant two player setup: Place 2 cubes on every city, 1
            cube on every town, and 1 cube on every new city goods display.
            Starting cities receive 2 cubes on the goods growth display.
          </p>
          <p>
            Equality Variant three player setup: Player 2 cubes on every city, 1
            cube on every town, and 2 cubes on every new city goods display.
            Starting cities recieve the full 3 cubes on the goods growth
            display.
          </p>
        </li>
      </ul>
    </div>
  );
}

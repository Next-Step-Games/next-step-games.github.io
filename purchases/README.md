# Selling on or off (switches.json)

`switches.json` tells which games sell things for real money. The games with the `com.nextstepgames.iap` package (1.3.0 or newer)
read it when they start, so a change needs no new build: players see it the next time they start the game with a connection.

- `app`: the game's package name. A game that is not in the list does not sell.
- `on`: `true` = the shop is shown, `false` = it is hidden. What a player has bought earlier keeps working.
- `minVersion`: older versions do not sell. Empty = every version.

Before turning a game on, its products must be active in Google Play Console with the same ids as in the game.

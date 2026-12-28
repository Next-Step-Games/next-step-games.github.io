# Selling on or off (switches.json)

`switches.json` tells which games sell things for real money. The games with the `com.nextstepgames.iap` package (1.3.0 or newer)
read it when they start, so a change needs no new build: players see it the next time they start the game with a connection.

- `app`: the game's package name. A game that is not in the list does not sell.
- `on`: `true` = the shop is shown, `false` = it is hidden. What a player has bought earlier keeps working.
- `minVersion`: older versions do not sell. Empty = every version.
- `offers`: offers of a limited time, for games with version 1.4.0 or newer of the package. Empty = none. Times are in UTC:
  `[{ "id": "launch", "from": "2027-03-01T09:00:00Z", "until": "2027-03-15T09:00:00Z" }]`. The game decides what the offer gives:
  `launch` in Wanderhull = 50 % more minerals in the mineral packs. An offer must really end: do not keep moving `until`.

Before turning a game on, its products must be active in Google Play Console with the same ids as in the game.

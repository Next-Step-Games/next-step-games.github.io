# News for the games (news.json)

`news.json` is read by every Next Step Games game that has the `com.nextstepgames.news` package (Tic Tac Roll,
Turnle, Treasure Airplane, Beamwick). It holds notices and ads for our other games. Edit it here and the games show the change the next time
they start (no new build needed). Pictures go in `images/` (about 2:1, e.g. 1024 x 500 JPG).

Each item: `id` (unique, never reuse one), `texts` (per language: `lang`, `title`, `body`, optional `button`),
optional `games` (package names that show it), `promotedApp` (the advertised game: hidden in that game itself),
`start` / `end` ("yyyy-MM-dd"), `minVersion` / `maxVersion`, `popup` (opens by itself once; at most one automatic
opening a day, never on the install day), `priority` (bigger first), `imageUrl`, `url` (a Google Play link opens the
Play Store). Full description: the package README.

Packages: Tic Tac Roll `com.NextStepGames.TicTacRoll`, Turnle `com.nextstepgames.turnle`,
Treasure Airplane `com.NextStepGames.TreasureAirplane`, Beamwick `com.nextstepgames.beamwick`.

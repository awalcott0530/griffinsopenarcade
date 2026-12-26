# Griffin's Open Arcade

A responsive arcade experience built with plain HTML, CSS, and JavaScript. It includes an arcade loading cutscene, a game-preference survey, a customizable avatar and background, 20 playable arcade machines, and an HTTPS game URL launcher.

## Run locally

Requires Node.js 24 or newer. The built-in SQLite module stores player accounts and progress; no package installation is needed.

```sh
npm start
```

Open [http://localhost:8000](http://localhost:8000). Use `PORT` to choose another port and `ARCADE_DB_PATH` to choose another SQLite database location. The default database is `data/arcade.sqlite` and is ignored by Git.

Run the backend integration tests with:

```sh
npm test
```

## Accounts and progression

Create an account from the **Player** button to save progress across sessions. Completing daily arcade missions earns XP and gems; levels unlock additional community-game URL slots. Gems can buy backgrounds and avatars. Avatar items marked tradable can be offered to public players from the player hub. Players can hide their level and avatar from the public list.

The Arcade Passport keeps a local record of shifts completed and customers served, with optional badges at 1, 3, and 7 completed shifts. Passport progress does not expire and has no daily streaks.

Visiting the Ticket Counter plays a short transit cutscene before opening its listings. Rare ticket items rotate every two hours.

After the intro, browse 20 arcade machines on the floor and select any machine to play. The machines use an original jumping challenge: press **Space**, **W**, or **↑** to leap over incoming obstacles and chase a high score. **Customer Dash** remains available as a separate arcade run. Players can also add community game URLs as they unlock account slots. Mission durations are checked against server-observed elapsed time and the client's report, but browser-based gameplay is not cheat-proof.

## Add web games

Signed-in players can add HTTPS game URLs as their level unlocks slots. Guests can add URLs saved in their current browser. Select **Play game** to try loading a page inside the restricted iframe; some sites block embedding, in which case the dialog offers an external link. Only HTTPS URLs are accepted.

The loading cutscene plays synthesized zoom sound effects when the browser permits audio playback; if autoplay is blocked, the first click or key press enables them.

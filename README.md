# Griffin's Open Arcade

A responsive game portal built with plain HTML, CSS, and JavaScript. It includes an 18-second space-travel intro, optional synthesized music, a game-preference survey, a customizable avatar and background, Neon Dash, and an HTTPS game URL launcher.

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

Create an account from the **Player** button to save progress across sessions. Completing daily Neon Dash missions earns XP and gems; levels unlock the next catalog entry and one additional community-game URL slot. Gems can buy backgrounds and avatars. Avatar items marked tradable can be offered to public players from the player hub. Players can hide their level and avatar from the public list.

The arcade's additional built-in catalog entries are currently previews marked **Coming soon**; Neon Dash and community URLs are playable. Mission durations are checked against server-observed elapsed time and the client's report, but browser-based gameplay is not cheat-proof.

## Add web games

Signed-in players can add HTTPS game URLs as their level unlocks slots. Guests can add URLs saved in their current browser. Select **Play game** to try loading a page inside the restricted iframe; some sites block embedding, in which case the dialog offers an external link. Only HTTPS URLs are accepted.

Music is opt-in: use **Enable travel music** on the intro screen or **Music off/on** in the header. Browser audio starts only after a user action.

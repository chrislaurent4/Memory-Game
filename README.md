# Okinawa Memory 2.0 · 沖縄

Find eight matching pairs in as few moves as possible. Flip a card to discover a scene from Okinawa, from the bridge to Kouri Island to a traditional sanshin.

[Play on GitHub Pages](https://chrislaurent4.github.io/Memory-Game/) · French interface · HTML, CSS and vanilla JavaScript

<p align="center">
  <img src="screenshots/desktop.webp" width="65%" alt="Desktop game with three pairs revealed, including the bridge, the sanshin and the whale shark">
  <img src="screenshots/mobile.webp" width="27%" alt="The same game in a 390 by 844 pixel mobile viewport with the full grid and restart button visible">
</p>

## How to play

1. Select a card to start the timer. Select a second card to complete one move.
2. Matching cards stay visible with a green outline. Other cards turn face down after one second.
3. Find all eight pairs to see your move count and time. The lowest move count wins, with eight as the perfect score.

Choose **Rejouer** to restart at any time or **Nouvelle partie** after a win. Both buttons shuffle the board and reset the counters while keeping your personal best.

## Behind the game

I built this project during my Web and Mobile Development training at Studi. For version 2.0, I turned a simple matching game into a tribute to Okinawa. The turquoise card backs carry the Japanese characters 沖縄, and the tropical fish card features a photograph I took myself.

One challenge was handling a restart while two cards were still being compared. The game stores the pending timeout so it can cancel that comparison before building a new board. This prevents a previous turn from affecting the next game.

- **Board** — JavaScript duplicates eight local WebP images, shuffles the deck and creates 16 cards in a responsive CSS Grid.
- **Input** — The game ignores clicks on revealed cards and blocks further selections while comparing a pair.
- **Timing** — The timer measures elapsed time from the first valid click and stops when the game confirms the final pair.
- **Personal best** — The game stores the fewest moves in `localStorage` when available. It remains playable if storage is unavailable.

<p align="center">
  <img src="screenshots/victory.webp" width="58%" alt="Victory dialog showing 19 moves in 1 minute 42 seconds and a button to start another game">
</p>

## Run locally

Download and extract the repository or clone it with Git.

```bash
git clone https://github.com/chrislaurent4/Memory-Game.git
cd Memory-Game
```

Open `index.html` in a browser. All card images are included in `images/`. No build step or package installation is required.

## Manual checks

I tested the game in Firefox on macOS and used Firefox Responsive Design Mode to check the layout at 390 px and 320 px widths.

| Scenario | Expected result |
| --- | --- |
| Select the same card twice | The move counter stays unchanged. |
| Select a third card during a comparison | Only the first two cards are compared. |
| Restart during a comparison | The new board starts face down at zero moves and 00:00. |
| Finish a game in fewer moves and reload | The new record persists when browser storage is available. |
| Finish in more moves than the record | The previous best remains visible. |

## Credits

**[Christophe Laurent](https://github.com/chrislaurent4)** — Developer and photographer of the tropical fish image.

The other seven card images are AI-generated illustrations inspired by Okinawa. They depict a hibiscus, Kouri Bridge, a beach on Miyakojima, a sanshin, a shisa, Shuri Castle and a whale shark.

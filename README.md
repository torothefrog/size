# Size It Up

A kid-friendly size guessing game, part of the [Pond](https://torothefrog.github.io/pond/) family. Play it at https://torothefrog.github.io/size/ - static HTML/CSS/JS, no install, no build step.

Comparisons always stay in one dimension: length with length, height with height. Things that have both (like a pencil) rotate to match: lying down for length, standing on its end for height.

Each round shows a reference object with its real size. Slide to resize the mystery object, lock it in, and see the real size. Up to 3 stars per round, 15 in total. Best score saves in the browser (localStorage key `size-it-up:best-stars`).

All art is simple inline SVG made for this game. Sizes and sources are listed in the "Where the sizes come from" panel in the game. House style follows the Pond [STYLE_GUIDE](https://github.com/torothefrog/pond/blob/main/STYLE_GUIDE.md): pond palette, bundled Nunito (SIL OFL, see `assets/fonts/OFL.txt`), uppercase kids' UI.

Inspired by Magnitudle's Size It Up (https://magnitudle.com/size-it-up). No Magnitudle art or data is used.

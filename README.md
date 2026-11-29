# Size It Up

A kid-friendly size guessing game, part of the [Pond](https://torothefrog.github.io/pond/) family. Play it at https://torothefrog.github.io/size/ - static HTML/CSS/JS, no install, no build step.

Comparisons always stay in one dimension: length with length, height with height. Things that have both (like a pencil) rotate to match: lying down for length, standing on its end for height.

Each round shows a reference object with its real size. Slide to resize the mystery object and lock it in. Your guess stays as a faded dashed outline while the picture grows or shrinks to the real size, then up to 10 stars light up one by one for how close you were (no percentages). 5 rounds, 50 stars in total. Best score saves in the browser (localStorage key `size-it-up:best-stars-10`).

There are 22 everyday things (animals, a chair, a grown-up, a car, a bus, a house, a 4-floor apartment block, a deck of cards, a Lego brick and figure, a broom, an apple, a banana and more). Each game draws 5 random pairs from the same pool, never more than 15 times apart, so every guess is possible to estimate.

All art is simple inline SVG made for this game. Sizes and sources are listed in the "Where the sizes come from" panel in the game. House style follows the Pond [STYLE_GUIDE](https://github.com/torothefrog/pond/blob/main/STYLE_GUIDE.md): pond palette, bundled Nunito (SIL OFL, see `assets/fonts/OFL.txt`), uppercase kids' UI.

Inspired by Magnitudle's Size It Up (https://magnitudle.com/size-it-up). No Magnitudle art or data is used.

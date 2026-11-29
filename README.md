# Size It Up

A kid-friendly size guessing game, part of the [Pond](https://torothefrog.github.io/pond/) family. Play it at https://torothefrog.github.io/size/ - static HTML/CSS/JS, no install, no build step.

Comparisons always stay in one dimension: length with length, height with height. Things that have both (like a pencil) rotate to match: lying down for length, standing on its end for height.

Each round shows a reference object with its real size. Slide to resize the mystery object and lock it in. Your guess stays as a faded dashed outline while the picture grows or shrinks to the real size, then up to 10 stars light up one by one for how close you were (no percentages). 5 rounds, 50 stars in total. Best score saves in the browser (localStorage key `size-it-up:best-stars-10`).

There are 19 everyday things. Bus and whale are length only; giraffe and elephant are height only; only pencil, VW Golf and Lego 2x4 brick appear in both pools (their art has matching proportions). Others: cat, house mouse, medium apple and banana, playing card, dining chair, grown-up, door, broom, two-storey house, 4-floor apartment block, Lego minifigure. Each game draws 5 random pairs from one pool, never more than 15 times apart. Exact sizes and sources (and which values are only typical) are in the in-game panel.
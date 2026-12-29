# Decisions

### 2026-12-29 Light only, white page, pastel blue
Instead of: light and dark, a colour of its own for every design. Why: the wish of the person who chose. One palette is in
`shared/base.css`. Pastels are only fields and figures, text and buttons are darker so that they can be read.
Price: no dark view at night. Look again if: people ask for it.

### 2026-12-29 Only the first screen differs, the rest is one order
Instead of: every design with its own order. Why: the designs looked scattered, and it is mostly mothers who look for hours,
prices and terms. The order is in the block `info` of `shared/core.js`.
Price: the designs are more alike.

### 2026-12-29 Heights move with JavaScript
Instead of: `interpolate-size`, `@starting-style` and `overlay` in CSS. Why: they are not in every browser yet, so there the
page jumped. `morph()` and `fold()` in `shared/core.js` use the Web Animations API. Price: about 50 lines to look after.
The old text leaves before the new one comes. Both at once were two texts on top of each other.

### 2026-12-29 Designs 2, 3 and 4 are gone
They were too far from what was wanted. They are in the history before this date. The others keep their old numbers and addresses,
because links to them were sent.

### 2026-12-29 The version of the files is added when publishing
Instead of: `?v=dev` written in the repo. Why: the modules import each other too, and the type check does not understand
`./data.js?v=dev`. `pages.yml` adds the number to every page and module and stops if one is left without it.
Price: it is seen only in the published files.

### 2026-12-29 Exam dates are approximate, and the page says so
Instead of: waiting for the school to confirm them. Why: these are designs to choose from, the user decided that the exact day does not
matter here. Price: the real site needs the dates from the order of the ministry.

### 2026-12-29 Places are kept in CSS while the script loads
Instead of: writing the top of the page in every `index.html`, or hiding the page until the script is ready. Why: the blocks stay
in one place, and the title is seen at once. Price: some heights are written by hand. When a block grows, measure the jump again.

### 2026-12-29 No tests in a browser yet
Every mistake on the screen so far was found by eye. Tests in a browser need a package, so they wait for the user's yes.

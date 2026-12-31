# How to edit this website

How the files are organised:

```
index.html          all the words on the page, one block per section
css/style.css       colours, fonts and layout
js/script.js        small helpers (timeline, light/dark switch, photo flip). Usually no need to touch
images/             profile photos photo1.jpg – photo4.jpg (square works best)
HOW-TO-EDIT.md      this guide
```

Every section in `index.html` starts with a comment like this:

```html
<!-- ===== SECTION: NEWS =====
     HOW TO EDIT: ... -->
```

Search for `SECTION:` to jump between sections. Each one has its own short instructions.

## Common changes

**Add a news item.** In the NEWS section, copy this line to the top of the list:

```html
<li><time>Jan 2027</time><span>Your news here.</span></li>
```

**Add a project.** In the PROJECTS section, copy a whole `<article> ... </article>` block and change the title, link, text and result.

**Add a publication (when your first paper is out).** Copy the NEWS section, rename it to Publications, and put one `<li>` per paper. Also add a menu link in the TOP MENU section.

**Change the photos.** The round photo flips like a coin to the next photo when clicked. The photos are `images/photo1.jpg` to `images/photo4.jpg`. To swap one, upload a new square photo with the same file name. To add or remove photos, edit the `data-photos="..."` list in the INTRO section (paths separated by commas, for example `images/photo5.jpg`; the first one shows when the page opens).

**Add a CV button.** Upload `cv.pdf` to the main folder of the repository, then in the INTRO section remove the comment marks around the CV button line.

**Change colours.** Open `css/style.css` and edit the COLOURS block at the top. The first colour is for light mode, the second for dark mode.

**Light / Dark / Auto switch.** The three round buttons in the top menu. Each visitor's choice is remembered in their own browser. Dark mode colours are the second value in each colour line of `css/style.css`.

**Timeline.** In the PATH SO FAR section, each bar has `data-from` and `data-to` years (for example, 2024.5 means about mid-2024).

## Publishing changes

Edit the files on GitHub (click the file, then the pencil icon) and commit. The site updates at https://mahendrakishor.github.io within a minute or two.

# How to Update Your Website

This guide shows how to change the words on your website: add a new award, a new presentation, a new job, and so on. You don't need to install anything or know how to code. You make every change right here on GitHub, in your web browser.

> **The one rule:** only change the **words**. Leave the things in angle brackets, like `<li>` or `</strong>`, exactly as they are. The easiest way to add something new is to **copy an existing entry and change its words.**

---

## 1. Which file is which page?

| Page on your website | File to edit |
|---|---|
| Home page (moving train, About Me, Contact) | `index.html` |
| Research | `research.html` |
| Education | `education.html` |
| Teaching | `teaching.html` |
| Service | `service.html` |

**Don't edit anything in the `assets` folder.** It holds the design and the train animation, not your text.

---

## 2. How to edit a page (step by step)

1. Go to your repository on GitHub and click the file you want to change, for example `education.html`.
2. Click the **pencil icon** (✏️) near the top right of the file. It says "Edit this file" when you hover over it.
3. Find the part you want to change. Press **Ctrl+F** (or **Cmd+F** on a Mac) and search for a word you know is there, like `Gannon`.
   - Each section starts with a marker line like this:
     `<!-- ========== SECTION: Fellowships & Awards ========== -->`
     These markers are notes for you. Visitors never see them.
4. Make your change. Section 4 below shows examples.
5. Click the green **Commit changes...** button at the top right. In the pop-up window, write a short note like "Added new award", then click **Commit changes** again.
6. Wait **1–2 minutes** and refresh your website. Your change is live. 🎉

---

## 3. What an entry looks like

Almost everything on the Research, Education, Teaching and Service pages is an "entry". Here's one from the Research page, with notes for each line:

```html
        <li class="row">                          ← start of the entry (don't change)
          <time>2026</time>                       ← the date on the left
          <div>
            <span class="where">Graduate Research Assistant &middot; Loyola University Chicago</span>   ← small gray line
            <strong>Friends of the Park Chicago</strong>        ← the main title
            <ul>
              <li>Conducted regression analysis of survey data...</li>   ← a bullet point
              <li>Findings published in the Park Roots Report.</li>      ← another bullet point
            </ul>
            <div class="more">
              <a href="https://fotp.org/park-roots/interactive" target="_blank" rel="noopener">Park Roots Report ↗</a>   ← a link
            </div>
          </div>
        </li>                                     ← end of the entry (don't change)
```

Not every entry has every part. Some have no bullet points or no links, and that's fine.

---

## 4. Common changes

### ✏️ Fix or change some words
Just edit the words between the brackets. For example, to change a title:

```html
<strong>Friends of the Park Chicago</strong>
```
becomes
```html
<strong>Friends of the Park Chicago (Research Team)</strong>
```

### ➕ Add a new entry (award, job, presentation...)
1. Find an entry in the right section that looks like the one you want, such as another award.
2. Select everything from its `<li class="row">` line down to its `</li>` line, and copy it.
3. Paste it **right above** the entry you copied, so the newest item comes first.
4. Change the words in your copy.

**Example: a new award with no bullets or links.** Paste this and change the words:

```html
        <li class="row">
          <time>2027</time>
          <div>
            <span class="where">Loyola University Chicago</span>
            <strong>Name of the Award</strong>
          </div>
        </li>
```

**Example: a new presentation with one extra line of detail.**

```html
        <li class="row">
          <time>2027</time>
          <div>
            <span class="where">Midwest Sociological Society Annual Meeting</span>
            <strong>&ldquo;Title of My Talk&rdquo;</strong>
            <p>Session: Name of the Session</p>
          </div>
        </li>
```

### ➖ Remove an entry
Delete everything from its `<li class="row">` line down to its matching `</li>` line, and nothing else.

### • Add or remove a bullet point
Bullets sit between `<ul>` and `</ul>`. To add one, copy a bullet line and change its words:
```html
              <li>Your new bullet point here.</li>
```
To remove a bullet, delete its whole `<li>...</li>` line.

### 🔗 Add a link
Inside an entry, add this just before the entry's last `</div>`. Put the web address between the quotation marks and your link text before the `↗`:

```html
            <div class="more">
              <a href="https://www.example.com" target="_blank" rel="noopener">Read more ↗</a>
            </div>
```
If the entry already has a `<div class="more">`, just copy one of its `<a ...>...</a>` lines and change it.

### 📝 Lists separated by dots (Methods & Software, Teaching Interests)
These are one line of text with items separated by `&middot;` (which shows up as a dot: ·). To add an item, type ` &middot; New Item` at the end, just before `</p>`.

### 🏠 Home page text
In `index.html`, search for these markers:
- `HOME: your name and the intro paragraph`: your name (for example, change `Katie Brandi, MA` to `Katie Brandi, PhD` someday! 🎓) and the intro paragraph.
- `HOME: small caption at the bottom of the train screen`: the two small lines at the bottom of the first screen.
- `SECTION: About Me`: the About Me paragraphs and the short timeline under them.
- `SECTION: Contact`: the contact links at the bottom.

---

## 5. Special characters (the `&...;` codes)

You'll see some odd codes in the text. Each one shows up on the website as a normal character:

| You'll see | It shows as | What it is |
|---|---|---|
| `&amp;` | & | the "and" sign |
| `&ndash;` | – | dash for date ranges, like 2022–2023 |
| `&middot;` | · | small dot |
| `&rsquo;` | ’ | apostrophe |
| `&ldquo;` and `&rdquo;` | “ ” | curly quotation marks |

When you type new text, you can type normal characters (’ “ ” – ·) and they will work fine. **The one exception is the & sign: always type it as `&amp;`.** Also avoid typing `<` or `>` in your text.

---

## 6. Changing your email or LinkedIn

Your email and LinkedIn link appear in several places: the buttons on the home page, the contact section, and the footer and top menu of **every** page. If either one changes, update it everywhere:

1. Open each of the 5 `.html` files.
2. Press Ctrl+F (Cmd+F on a Mac) and search for your old email (or `linkedin.com`).
3. Change every match, then commit.

---

## 7. Oops! How to undo a mistake

Don't worry: GitHub keeps every version of every file, so nothing is ever truly lost.

- **If the page looks broken after a change,** you most likely deleted part of a tag like `</li>` or `</div>`. The quickest fix is to undo your last change:
  1. Open the file on GitHub and click **History** (the clock icon near the top right).
  2. Click the change *before* yours, then click **View file** (or the `...` menu → **View file**).
  3. Click **Raw**, select all the text (Ctrl+A / Cmd+A) and copy it.
  4. Go back to the file, click the pencil ✏️, select everything, paste, and commit.
- **Not sure what went wrong?** On the History page, click your change. GitHub shows exactly what you changed, with removed lines in red and added lines in green.

---

## 8. Quick checklist before you click "Commit changes"

- [ ] Did I only change words, not the `<...>` parts?
- [ ] If I added an entry, does it start with `<li class="row">` and end with `</li>`?
- [ ] Did I type any & signs as `&amp;`?
- [ ] After 1–2 minutes, does the website look right?

# How to deploy on GitHub Pages (free)

## One-time setup

1. **Create a GitHub account** at https://github.com if you don't have one.

2. **Create a new repository**
   - Click the **+** button → *New repository*
   - Name it exactly: `<your-username>.github.io`
     (e.g. `thodoris.github.io`)
   - Set it to **Public**
   - Click *Create repository*

3. **Upload your files**
   - On the repository page click **Add file → Upload files**
   - Drag and drop everything inside this folder:
     `index.html`, `style.css`, `data.js`, and the entire `files/` folder
   - Click *Commit changes*

4. **Enable GitHub Pages**
   - Go to **Settings → Pages**
   - Under *Source* select **Deploy from a branch**
   - Branch: `main` / folder: `/ (root)`
   - Click *Save*

5. Your site will be live in ~1 minute at:
   `https://<your-username>.github.io`

---

## Adding a new exam exercise

1. Drop the PDF or image into the right folder:
   ```
   files/semester-X/<course-folder>/your-file.pdf
   ```

2. Open `data.js` and add a line to that course's `files` array:
   ```js
   { name: "Final Exam 2024", filename: "final-2024.pdf", type: "pdf" },
   ```

3. On GitHub, go to the correct folder under `files/`, click
   **Add file → Upload files**, upload the PDF/image, and commit.

4. Also update `data.js` on GitHub:
   go to `data.js` → click the pencil ✏️ icon → add your line → commit.

---

## Adding a new course

In `data.js`, inside the correct semester, add:
```js
{
  code: "CS301",
  name: "Algorithms",
  folder: "semester-3/cs301",
  files: [],
},
```
Then create the matching folder on GitHub.

## Adding a new semester

In `data.js`, add a new object to the `SEMESTERS` array:
```js
{
  id: 3,
  label: "Semester 3",
  courses: [],
},
```

# Entertainment Tracker — TV Show Form

**Student:** MURAYIRE Lesly Caella  
**Student ID:** 20252632744  
**Assignment:** Entertainment Form with "Next Episode" feature  

---

## Files

| File | Purpose |
|------|---------|
| `index.html` | The form structure and layout |
| `style.css` | All visual styling |
| `script.js` | All JavaScript logic |

---

## How to run

1. Open `index.html` in any web browser — no server needed.
2. Fill in the show name, season, and episode fields.
3. Click **Next Episode** to auto-increment the episode number.
4. The live badge updates as you type in `S01E07` format.
5. Click **Save entry** to confirm your log, or **Clear** to reset.

---

## Key feature — Next Episode button

```javascript
function nextEpisode() {
  let val = parseInt(epInput.value) || 0;
  epInput.value = val + 1;
  updateBadge();
  showToast('Episode ' + epInput.value);
}
```

Every click reads the current episode value, adds 1 to it, and writes it back.

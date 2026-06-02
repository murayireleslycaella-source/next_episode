// =============================================
//  Entertainment Tracker — script.js
//  Student: MURAYIRE Lesly Caella (20252632744)
// =============================================

// -- Get references to all the elements we need --
const showInput   = document.getElementById('show-name');
const seasonInput = document.getElementById('season');
const epInput     = document.getElementById('episode');
const badge       = document.getElementById('ep-badge-wrap');
const epLabel     = document.getElementById('ep-label');


// -----------------------------------------------
// FEATURE: Next Episode button
// Reads the current episode number, adds 1, and
// writes it back. If the field is empty, starts at 1.
// -----------------------------------------------
function nextEpisode() {
  let val = parseInt(epInput.value) || 0;  // if empty → treat as 0
  epInput.value = val + 1;                 // increment by 1
  updateBadge();                           // refresh the live badge
  showToast('Episode ' + epInput.value);   // show confirmation
}


// -----------------------------------------------
// Live badge — updates every time the user types
// Shows: "Show Name — S01E07" format
// Hides if any field is empty
// -----------------------------------------------
function updateBadge() {
  const show = showInput.value.trim();
  const s    = seasonInput.value;
  const e    = epInput.value;

  if (show && s && e) {
    badge.style.display = 'inline-flex';
    // padStart(2, '0') turns 7 → "07", leaves 12 → "12"
    epLabel.textContent = show
      + ' — S' + String(s).padStart(2, '0')
      + 'E'    + String(e).padStart(2, '0');
  } else {
    badge.style.display = 'none';
  }
}


// -----------------------------------------------
// Toast notification
// Slides up with a message, fades out after 1.6s
// clearTimeout prevents stacking when clicked fast
// -----------------------------------------------
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 1600);
}


// -----------------------------------------------
// Clear button — resets all fields and hides badge
// -----------------------------------------------
function resetForm() {
  showInput.value   = '';
  seasonInput.value = '';
  epInput.value     = '';
  badge.style.display = 'none';
}


// -----------------------------------------------
// Save button — validates fields, then confirms
// The 'return' stops the function early if invalid
// -----------------------------------------------
function submitForm() {
  const show = showInput.value.trim();
  const s    = seasonInput.value;
  const e    = epInput.value;

  if (!show || !s || !e) {
    showToast('Fill all fields first');
    return; // stop here — don't save
  }

  showToast(
    'Saved — ' + show
    + ' S' + String(s).padStart(2, '0')
    + 'E' + String(e).padStart(2, '0')
  );
}


// -----------------------------------------------
// Listen for typing on all three inputs
// Each keystroke triggers updateBadge()
// -----------------------------------------------
[showInput, seasonInput, epInput].forEach(function(el) {
  el.addEventListener('input', updateBadge);
});

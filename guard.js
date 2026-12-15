// Meet hangs up in its own beforeunload handler, which runs before the
// user answers the prompt. Registering first (document_start, capture) and
// stopping propagation keeps Meet's handler from running while in a call.
// Prompt only while in a call: the "Leave call" button exists only then.
// ponytail: English aria-label only; add other locales if needed.
addEventListener('beforeunload', (e) => {
  if (!document.querySelector('[aria-label*="leave call" i]')) return;
  e.stopImmediatePropagation();
  e.preventDefault();
}, true);

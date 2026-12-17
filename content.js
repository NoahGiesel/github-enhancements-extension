// GitHub Base Branch Copy
// Adds a "copy" button next to the base (parent) branch on pull requests,
// like the one GitHub already shows for the head (child) branch.
(() => {
  'use strict';

  const PR_RE = /^\/[^/]+\/[^/]+\/pull\/\d+/;
  const BTN_CLASS = 'gbbc-btn';
  const BRANCH_SEL = '[class*="BranchName"]'; // new React UI (Primer BranchName)

  const ICON_COPY =
    '<svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">' +
    '<path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"/>' +
    '<path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"/></svg>';
  const ICON_CHECK =
    '<svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">' +
    '<path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>';

  // Inject styles once.
  const style = document.createElement('style');
  style.textContent =
    `.${BTN_CLASS}{display:inline-flex;align-items:center;vertical-align:middle;` +
    `margin:0 2px 0 4px;padding:2px;border:0;border-radius:6px;background:none;cursor:pointer;` +
    `color:var(--fgColor-muted,#656d76);line-height:0}` +
    `.${BTN_CLASS}:hover{color:var(--fgColor-accent,#0969da);background:var(--bgColor-neutral-muted,rgba(175,184,193,.2))}` +
    `.${BTN_CLASS}.gbbc-ok{color:var(--fgColor-success,#1a7f37)}`;
  (document.head || document.documentElement).appendChild(style);

  // Branch names can't contain ":", so "owner:branch" -> "branch".
  const branchName = (el) => {
    const t = (el.textContent || '').trim();
    const i = t.lastIndexOf(':');
    return i === -1 ? t : t.slice(i + 1);
  };

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
  };

  const makeButton = (ref) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = BTN_CLASS;
    btn.setAttribute('aria-label', 'Copy base branch name to clipboard');
    btn.title = 'Copy base branch';
    btn.innerHTML = ICON_COPY;
    let timer = 0;
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const name = branchName(ref);
      if (!name) return;
      await copy(name);
      btn.innerHTML = ICON_CHECK;
      btn.classList.add('gbbc-ok');
      btn.title = 'Copied: ' + name;
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.innerHTML = ICON_COPY;
        btn.classList.remove('gbbc-ok');
        btn.title = 'Copy base branch';
      }, 1500);
    });
    return btn;
  };

  // Find the base branch elements on the page.
  const findBaseRefs = () => {
    // Classic UI: <span class="commit-ref base-ref">
    const classic = document.querySelectorAll('.commit-ref.base-ref');
    if (classic.length) return classic;

    // React UI: in "into BASE from HEAD" the first BranchName of the group is the base.
    const out = new Set();
    for (const el of document.querySelectorAll(BRANCH_SEL)) {
      if (el.parentElement && el.parentElement.closest(BRANCH_SEL)) continue; // outermost only
      let a = el.parentElement;
      for (let i = 0; i < 4 && a; i++, a = a.parentElement) {
        const refs = [...a.querySelectorAll(BRANCH_SEL)].filter(
          (r) => !(r.parentElement && r.parentElement.closest(BRANCH_SEL))
        );
        if (refs.length >= 2) {
          out.add(refs[0]);
          break;
        }
      }
    }
    return out;
  };

  const scan = () => {
    for (const ref of findBaseRefs()) {
      const next = ref.nextElementSibling;
      if (next && next.classList.contains(BTN_CLASS)) continue;
      ref.after(makeButton(ref));
    }
  };

  // GitHub is an SPA: watch the DOM, but do work at most once per frame
  // and only on pull request pages.
  let queued = false;
  const schedule = () => {
    if (queued || !PR_RE.test(location.pathname)) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      scan();
    });
  };

  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  document.addEventListener('turbo:load', schedule);
  schedule();
})();

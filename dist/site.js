document.querySelectorAll('[data-demo]').forEach((demo) => {
  const access = demo.querySelector('[data-access]');
  const approve = demo.querySelector('[data-approve]');
  const ticket = demo.querySelector('[data-ticket-state]');
  const result = demo.querySelector('[data-result]');
  let hasAccess = true;
  let committed = false;
  const show = (kind, icon, title, detail) => {
    result.className = `demo-result${kind ? ` ${kind}` : ''}`;
    result.querySelector('.result-icon').textContent = icon;
    result.querySelector('strong').textContent = title;
    result.querySelector('p > span').textContent = detail;
  };
  access.addEventListener('click', () => {
    if (committed) return;
    hasAccess = !hasAccess;
    access.setAttribute('aria-checked', String(hasAccess));
    show('', '○', hasAccess ? 'Ready for review' : 'Access revoked', hasAccess ? 'The ticket is still open. Nothing has been written.' : 'The review is still open. Try approving with access revoked.');
  });
  approve.addEventListener('click', () => {
    if (committed) return;
    if (!hasAccess) {
      show('blocked', '×', 'Write blocked · HTTP 404', 'Current access check failed. Ticket stays open; receipt remains uncommitted.');
      return;
    }
    committed = true;
    ticket.textContent = 'Resolved'; ticket.classList.add('resolved');
    access.disabled = true; approve.disabled = true;
    approve.textContent = 'Change approved';
    show('success', '✓', 'Change committed · HTTP 200', 'Access and the proposed change passed. Ticket update and receipt commit together.');
  });
  demo.querySelector('[data-reset]').addEventListener('click', () => {
    hasAccess = true; committed = false;
    access.setAttribute('aria-checked', 'true'); access.disabled = false;
    approve.disabled = false; approve.textContent = 'Approve change';
    ticket.textContent = 'Open'; ticket.classList.remove('resolved');
    show('', '○', 'Ready for review', 'The ticket is still open. Nothing has been written.');
  });
});

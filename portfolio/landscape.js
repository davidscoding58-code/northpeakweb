(()=> {
  'use strict';
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-project-category]'));
  const count = document.getElementById('project-count');
  filters.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      let visible = 0;
      for (const card of cards) {
        card.hidden = filter !== 'all' && card.dataset.projectCategory !== filter;
        if (!card.hidden) visible++;
      }
      for (const other of filters) other.setAttribute('aria-pressed', String(other === button));
      if (count) count.textContent = visible === 1 ? '1 concept shown' : visible + ' concepts shown';
    });
  });
  const form = document.getElementById('inquiry-form');
  const button = document.getElementById('inquiry-preview');
  const result = document.getElementById('preview-result');
  if (form && button && result) {
    form.addEventListener('submit', event => {
      event.preventDefault();
    });
    // Never submit or store any user-entered details. The result is an on-page text preview only.
    button.addEventListener('click', () => {
      result.textContent = '';
      if (!form.reportValidity()) return;
      const service = document.getElementById('inquiry-service');
      const timeline = document.getElementById('inquiry-timeline');
      const chosenService = service.options[service.selectedIndex].textContent;
      const chosenTimeline = timeline.options[timeline.selectedIndex].textContent;
      result.textContent = 'Preview ready — ' + chosenService + ' / ' + chosenTimeline
        + '. Nothing was sent or stored. This is a fictional website demonstration.';
    });
    form.addEventListener('input', () => { result.textContent = ''; });
  }
})();

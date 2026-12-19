(() => {
  'use strict';
  const slider = document.getElementById('finish-slider');
  const stage = document.getElementById('finish-comparison');
  const output = document.getElementById('finish-output');
  if (slider && stage && output) {
    function revealFinish() {
      const parsed = Number(slider.value);
      const position = Number.isFinite(parsed) ? Math.min(100, Math.max(0, Math.round(parsed))) : 50;
      stage.style.setProperty('--reveal', position + '%');
      output.textContent = position + '% enhanced finish visible; ' + (100 - position) + '% untreated finish visible.';
    }
    slider.addEventListener('input', revealFinish);
    slider.addEventListener('change', revealFinish);
    revealFinish();
  }
  const form = document.getElementById('estimate-form');
  const service = document.getElementById('estimate-service');
  const vehicle = document.getElementById('estimate-vehicle');
  const totalEl = document.getElementById('estimate-total');
  const breakdown = document.getElementById('estimate-breakdown');
  const preview = document.getElementById('estimate-preview');
  const result = document.getElementById('estimate-result');
  if (form && service && vehicle && totalEl && breakdown && preview && result) {
    const bases = Object.freeze({signature:14900,enhancement:25900,ceramic:49900});
    const sizes = Object.freeze({compact:0,suv:4500,oversized:9000});
    const extra = Object.freeze({glass:3500,wheel:6000});
    const addons = Array.from(document.querySelectorAll('[data-estimate-addon]'));
    const money = cents => '$' + (cents / 100).toFixed(2);
    function calculate() {
      const servicePrice = Object.prototype.hasOwnProperty.call(bases,service.value) ? bases[service.value] : null;
      const vehiclePrice = Object.prototype.hasOwnProperty.call(sizes,vehicle.value) ? sizes[vehicle.value] : null;
      if (servicePrice === null || vehiclePrice === null) return null;
      const selected = new Set();
      let extraPrice = 0;
      for (const addon of addons) {
        const key = addon.dataset.estimateAddon;
        if (!addon.checked) continue;
        if (!Object.prototype.hasOwnProperty.call(extra,key) || selected.has(key)) return null;
        selected.add(key);
        extraPrice += extra[key];
      }
      return {total:servicePrice + vehiclePrice + extraPrice,servicePrice,vehiclePrice,extraPrice};
    }
    function refresh() {
      result.textContent = '';
      const price = calculate();
      if (!price) {
        totalEl.textContent = 'Unavailable';
        breakdown.textContent = 'Choose valid example options.';
        return null;
      }
      totalEl.textContent = money(price.total);
      breakdown.textContent = 'Service ' + money(price.servicePrice) + ' + vehicle size ' + money(price.vehiclePrice) + ' + add-ons ' + money(price.extraPrice) + '.';
      return price;
    }
    form.addEventListener('submit',event => event.preventDefault());
    form.addEventListener('change',refresh);
    preview.addEventListener('click', () => {
      const price = refresh();
      if (!form.reportValidity() || !price) return;
      result.textContent = 'Sample estimate: ' + money(price.total) + '. Nothing is sent or stored. This is not a quote or booking.';
    });
    refresh();
  }
})();

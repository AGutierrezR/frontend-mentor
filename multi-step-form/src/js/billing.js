import { PLANS, ADDONS, BILLING_CYCLE, calculatePrice } from './catalog.js';
import { formatPrice } from './utils.js';

function togglePlanOfferLabel(el, isYearly) {
  const free = el.querySelector('[data-plan-offer]');
  if (!free) return;
  if (isYearly) {
    free.removeAttribute('hidden');
  } else {
    free.setAttribute('hidden', '');
  }
}

export function updatePrices(root, isYearly) {
  const billing = isYearly ? BILLING_CYCLE.YEARLY : BILLING_CYCLE.MONTHLY;

  const planEl = Array.from(root.querySelectorAll('[data-plan]'));
  planEl.forEach((el) => {
    const plan = PLANS.find((p) => p.id === el.getAttribute('data-plan'));
    if (!plan) return;

    const priceEl = el.querySelector('[data-plan-price]');
    priceEl.textContent = formatPrice(calculatePrice(plan, billing), billing);

    togglePlanOfferLabel(el, isYearly);
  });

  const addonElements = Array.from(root.querySelectorAll('[data-addon]'));

  addonElements.forEach((el) => {
    const addon = ADDONS.find((a) => a.id === el.getAttribute('data-addon'));
    if (!addon) return;
    const priceEl = el.querySelector('[data-addon-price]');
    priceEl.textContent = `+${formatPrice(calculatePrice(addon, billing), billing)}`;
  });

  const sw = root.querySelector('[data-billing-switch]');
  if (sw) {
    sw.setAttribute(
      'aria-label',
      `Toggle billing frequency, currently ${isYearly ? 'Yearly' : 'Monthly'}`,
    );
  }
}

export function initBilling(root = document) {
  const sw = root.querySelector('[data-billing-switch]');
  if (!sw) return;
  const update = () => updatePrices(root, sw.checked);
  sw.addEventListener('change', update);
  update();
}

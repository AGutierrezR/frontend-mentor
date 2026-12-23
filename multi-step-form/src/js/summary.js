import { ADDONS, BILLING_CYCLE, calculatePrice, PLANS } from './catalog.js';
import { formatPrice } from './utils.js';

export function readSelections(root) {
  const planInput = root.querySelector('input[name="plan"]:checked');
  const planId = planInput ? planInput.value : 'arcade';

  const billingSwitch = root.querySelector('[data-billing-switch]');
  const billing =
    billingSwitch && billingSwitch.checked ? BILLING_CYCLE.YEARLY : BILLING_CYCLE.MONTHLY;

  const addonInputs = Array.from(
    root.querySelectorAll('input[type="checkbox"][name="addon"]:checked'),
  );

  const addonIds = addonInputs
    .map((input) => input.value)
    .filter((addonId) => ADDONS.some((addon) => addon.id === addonId));

  return { planId, billing, addonIds };
}

function capitalize(value) {
  const text = String(value ?? '');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function computeSummary(selection = {}) {
  const { planId, billing = BILLING_CYCLE.MONTHLY, addonIds = [] } = selection;

  const plan = PLANS.find(({ id }) => id === planId) ?? PLANS[0];
  const pricedPlan = { name: plan.name, price: calculatePrice(plan, billing) };

  const addons = addonIds
    .map((addonId) => ADDONS.find(({ id }) => id === addonId))
    .filter(Boolean)
    .map((addon) => ({ name: addon.name, price: calculatePrice(addon, billing) }));

  const total = addons.reduce((sum, addon) => sum + addon.price, pricedPlan.price);

  return { plan: pricedPlan, billing, addons, total };
}

export function renderSummary(root, summary) {
  const summaryPlanDescriptionEl = root.querySelector('[data-summary-plan-name]');
  summaryPlanDescriptionEl.textContent = `${summary.plan.name} (${capitalize(summary.billing)})`;

  const summaryPlanPriceEl = root.querySelector('[data-summary-plan-price]');
  summaryPlanPriceEl.textContent = formatPrice(summary.plan.price, summary.billing);

  const addonsContainer = root.querySelector('[data-summary-addons]');

  addonsContainer.innerHTML = '';

  summary.addons.forEach((addon) => {
    const row = document.createElement('div');
    row.className = 'repel';
    row.innerHTML = `
        <div class="summary__addons-description">${addon.name}</div>
        <div class="summary__addons-price">+${formatPrice(addon.price, summary.billing)}</div>
      `;
    addonsContainer.appendChild(row);
  });

  const totalLabel = root.querySelector('[data-summary-total-label]');
  totalLabel.textContent = `Total (per ${summary.billing === BILLING_CYCLE.YEARLY ? 'year' : 'month'})`;

  const totalPrice = root.querySelector('[data-summary-total-price]');
  totalPrice.textContent = `+${formatPrice(summary.total, summary.billing)}`;
}

export function updateSummary(root) {
  const selections = readSelections(root);
  const summary = computeSummary(selections);

  renderSummary(root, summary);
}

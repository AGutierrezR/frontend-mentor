/**
 * Supported billing cycle identifiers.
 *
 * Used as the canonical values for the `billing` argument of
 * {@link price} and as the keys/labels for billing-cycle selection UI.
 *
 * @readonly
 * @enum {string}
 */
export const BILLING_CYCLE = Object.freeze({
  YEARLY: 'yearly',
  MONTHLY: 'monthly',
});

/**
 * Multiplier applied to monthly prices when user switch to yearly billing.
 * @type {number}
 */
export const YEARLY_MULTIPLIER = 10;

/**
 * @typedef {Object} CatalogItem
 * @property {string} id - Stable identifier used for selection and persistence.
 * @property {string} name - Human-readable label shown in the UI.
 * @property {number} monthlyPrice - Base price in currency units per month.
 */

/**
 * Available subscription plans.
 * @type {CatalogItem[]}
 */
export const PLANS = [
  { id: 'arcade', name: 'Arcade', monthlyPrice: 9 },
  { id: 'advanced', name: 'Advanced', monthlyPrice: 12 },
  { id: 'pro', name: 'Pro', monthlyPrice: 15 },
];

/**
 * Optional add-ons that can be attached to a plan.
 * @type {CatalogItem[]}
 */
export const ADDONS = [
  { id: 'online-service', name: 'Online service', monthlyPrice: 1 },
  { id: 'larger-storage', name: 'Larger storage', monthlyPrice: 2 },
  { id: 'customizable-profile', name: 'Customizable profile', monthlyPrice: 2 },
];

/**
 * Calculates the price of a catalog item for the specified billing cycle.
 * Monthly prices are returned unchanged; yearly prices are multiplied by
 * {@link YEARLY_MULTIPLIER}.
 *
 * @param {CatalogItem} catalogItem - Plan or add-on whose `monthlyPrice` is the base.
 * @param {'monthly' | 'yearly'} billingCycle - Billing cycle for which to calculate the price.
 * @returns {number} The price in currency units for the selected billing cycle.
 */
export function calculatePrice(catalogItem, billingCycle) {
  const billingCycleMultiplier = billingCycle === BILLING_CYCLE.YEARLY ? YEARLY_MULTIPLIER : 1;
  return catalogItem.monthlyPrice * billingCycleMultiplier;
}

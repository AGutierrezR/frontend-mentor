
export function formatPrice(price, billingCycle = 'monthly') {
  return `$${price}/${billingCycle === 'yearly' ? 'yr' : 'mo'}`;
}

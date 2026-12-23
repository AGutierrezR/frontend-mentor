import { describe, it, expect, beforeEach } from 'vitest';
import { updatePrices } from '../src/js/billing.js';

describe('billing price toggle', () => {
  let root;
  let isYearly = true;

  beforeEach(() => {
    document.body.innerHTML = /* HTML */ `
      <div data-plan="arcade">
        <p data-plan-price>$9/mo</p>
        <p hidden data-plan-offer>2 months free</p>
      </div>
      <div data-plan="advanced">
        <p data-plan-price>$12/mo</p>
        <p hidden data-plan-offer>2 months free</p>
      </div>
      <div data-plan="pro">
        <p data-plan-price>$15/mo</p>
        <p hidden data-plan-offer>2 months free</p>
      </div>
      <div data-addon="online-service">
        <span data-addon-price>+$1/mo</span>
      </div>
      <div data-addon="larger-storage">
        <span data-addon-price>+$2/mo</span>
      </div>
      <div data-addon="customizable-profile">
        <span data-addon-price>+$2/mo</span>
      </div>
      <input data-billing-switch type="checkbox" />
    `;
    root = document.body;
  });

  describe('updatePrices', () => {
    it('switches plan and addon prices to yearly', () => {
      updatePrices(root, isYearly);
      const planPrices = [...root.querySelectorAll('[data-plan-price]')].map(
        (el) => el.textContent,
      );
      const addonPrices = [...root.querySelectorAll('[data-addon-price]')].map(
        (el) => el.textContent,
      );
      expect(planPrices).toEqual(['$90/yr', '$120/yr', '$150/yr']);
      expect(addonPrices).toEqual(['+$10/yr', '+$20/yr', '+$20/yr']);
    });

    it('restores monthly prices', () => {
      updatePrices(root, isYearly);
      updatePrices(root, !isYearly);
      const planPrices = [...root.querySelectorAll('[data-plan-price]')].map(
        (el) => el.textContent,
      );
      expect(planPrices).toEqual(['$9/mo', '$12/mo', '$15/mo']);
    });

    it('toggles the 2 months free offer visibility', () => {
      updatePrices(root, isYearly);
      const offers = [...root.querySelectorAll('[data-plan-offer]')];
      expect(offers).toHaveLength(3);
      expect(offers.every((el) => !el.hidden)).toBe(true);
      updatePrices(root, !isYearly);
      expect(offers.every((el) => el.hidden)).toBe(true);
    });
  });
});


import { describe, it, expect, beforeEach } from 'vitest';
import { computeSummary, readSelections, renderSummary } from '../src/js/summary';

describe('summary', () => {
  let root;
  const advancedYearlySelection = {
    planId: 'advanced',
    billing: 'yearly',
    addonIds: ['online-service', 'customizable-profile'],
  };

  const advancedMonthlySelection = {
    planId: 'advanced',
    billing: 'monthly',
    addonIds: ['online-service', 'customizable-profile'],
  };

  beforeEach(() => {
    document.body.innerHTML = `
      <input type="radio" name="plan" value="advanced" checked />
      <input class="switch-input" data-billing-switch type="checkbox" checked />
      <fieldset>
        <input type="checkbox" name="addon" value="online-service" checked />
        <input type="checkbox" name="addon" value="larger-storage" />
        <input type="checkbox" name="addon" value="customizable-profile" checked />
      </fieldset>
    `;

    root = document.body;
  });

  describe('readSelections', () => {
    it('read plan, billing, and selected addons from dom', () => {
      const selections = readSelections(root);

      expect(selections).toEqual({
        planId: 'advanced',
        billing: 'yearly',
        addonIds: ['online-service', 'customizable-profile'],
      });
    });
  });

  describe('computeSummary', () => {
    const advancedMonthlySelection = {
      planId: 'advanced',
      billing: 'monthly',
      addonIds: ['online-service', 'customizable-profile'],
    };

    const advancedYearlySelection = {
      ...advancedMonthlySelection,
      billing: 'yearly',
    };

    it('totals monthly plan + addons', () => {
      const summary = computeSummary(advancedMonthlySelection);

      expect(summary).toEqual({
        plan: {
          name: 'Advanced',
          price: 12,
        },
        billing: 'monthly',
        addons: [
          { name: 'Online service', price: 1 },
          { name: 'Customizable profile', price: 2 },
        ],
        total: 15,
      });
    });

    it('scales prices by 10 for yearly', () => {
      const summary = computeSummary(advancedYearlySelection);

      expect(summary).toEqual({
        plan: {
          name: 'Advanced',
          price: 120,
        },
        billing: 'yearly',
        addons: [
          { name: 'Online service', price: 10 },
          { name: 'Customizable profile', price: 20 },
        ],
        total: 150,
      });
    });
  });

  describe('renderSummary', () => {
    /** @type {HTMLElement} */
    let root;

    beforeEach(() => {
      document.body.innerHTML = /* HTML */ `
        <div data-summary-plan-name></div>
        <div data-summary-plan-price></div>
        <div data-summary-addons></div>
        <span data-summary-total-label>Total (per month/year)</span>
        <span data-summary-total-price>Total</span>
      `;

      root = document.body;
    });

    it('renders plan, addons, and total into the summary markup', () => {
      renderSummary(root, {
        plan: {
          name: 'Advanced',
          price: 12,
        },
        billing: 'monthly',
        addons: [
          { name: 'Online service', price: 1 },
          { name: 'Customizable profile', price: 2 },
        ],
        total: 15,
      });

      expect(root.querySelector('[data-summary-plan-name]').textContent).toBe('Advanced (Monthly)');
      expect(root.querySelector('[data-summary-plan-price]').textContent).toBe('$12/mo');
      expect(root.querySelector('[data-summary-total-label]').textContent).toBe(
        'Total (per month)',
      );
      expect(root.querySelector('[data-summary-total-price]').textContent).toBe('+$15/mo');

      const addonRows = root.querySelectorAll('[data-summary-addons] > *');
      expect(addonRows.length).toBe(2);
      expect(addonRows[0].querySelector('.summary__addons-description').textContent).toBe(
        'Online service',
      );
      expect(addonRows[0].querySelector('.summary__addons-price').textContent).toBe('+$1/mo');
      expect(addonRows[1].querySelector('.summary__addons-description').textContent).toBe(
        'Customizable profile',
      );
      expect(addonRows[1].querySelector('.summary__addons-price').textContent).toBe('+$2/mo');
    });

    it('renders plan, addons, and total into the summary markup (yearly)', () => {
      renderSummary(root, {
        plan: {
          name: 'Advanced',
          price: 12,
        },
        billing: 'yearly',
        addons: [
          { name: 'Online service', price: 1 },
          { name: 'Customizable profile', price: 2 },
        ],
        total: 15,
      });

      expect(root.querySelector('[data-summary-plan-name]').textContent).toBe('Advanced (Yearly)');
      expect(root.querySelector('[data-summary-plan-price]').textContent).toBe('$12/yr');
      expect(root.querySelector('[data-summary-total-label]').textContent).toBe('Total (per year)');
      expect(root.querySelector('[data-summary-total-price]').textContent).toBe('+$15/yr');

      const addonRows = root.querySelectorAll('[data-summary-addons] > *');
      expect(addonRows.length).toBe(2);
      expect(addonRows[0].querySelector('.summary__addons-description').textContent).toBe(
        'Online service',
      );
      expect(addonRows[0].querySelector('.summary__addons-price').textContent).toBe('+$1/yr');
      expect(addonRows[1].querySelector('.summary__addons-description').textContent).toBe(
        'Customizable profile',
      );
      expect(addonRows[1].querySelector('.summary__addons-price').textContent).toBe('+$2/yr');
    });
  });
});

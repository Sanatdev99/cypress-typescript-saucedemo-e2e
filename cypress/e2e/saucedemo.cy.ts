describe('SauceDemo E-Commerce Automated Tests', () => {

  beforeEach((): void => {
    cy.visit('https://www.saucedemo.com/');
  });

  // Scenario 1: Login & Navigation
  it('should log in successfully with valid credentials', (): void => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('be.visible').and('have.text', 'Products');
  });

  // Scenario 2: Selecting Item & Cart Check
  it('should add an item to cart and verify cart badge', (): void => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.contains('.inventory_item', 'Sauce Labs Backpack')
      .find('button')
      .click();

    cy.get('.shopping_cart_badge')
      .should('be.visible')
      .and('have.text', '1');
  });

  // BONUS TASK: Using .then() and .spread()
  it('BONUS: should extract multiple item names using then and spread', (): void => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.get('.inventory_item_name')
      .then(($items: JQuery<HTMLElement>): string[] => {
        const itemTexts: string[] = $items
          .map((_: number, el: HTMLElement) => Cypress.$(el).text())
          .get();
        return itemTexts.slice(0, 2);
      })
      .spread((firstItem: string, secondItem: string): void => {
        expect(firstItem).to.equal('Sauce Labs Backpack');
        expect(secondItem).to.equal('Sauce Labs Bike Light');
      });
  });

});
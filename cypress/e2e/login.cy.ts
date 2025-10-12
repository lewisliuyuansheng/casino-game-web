describe('Home Page and Login', () => {
  it('loads the home page', () => {
    cy.visit('/');
    cy.contains('OMEGA Gaming').should('be.visible');
  });

  it('logs in with valid credentials', () => {
    cy.visit('/');
    // Open login modal (adjust selector as needed)
    cy.contains(/login/i).click();

    // Fill in username and password (adjust input selectors as needed)
    cy.get('input[name="username"]').type('betuser1');
    cy.get('input[name="password"]').type('My@Pass1');

    // Click the login button
    cy.contains('button', /login/i).click();

    // Assert login success (adjust selector/text as needed)
    cy.contains(/login successful/i).should('be.visible');
    // Optionally, check for user greeting or logout button
    // cy.contains(/hello/i).should('be.visible');
  });
});

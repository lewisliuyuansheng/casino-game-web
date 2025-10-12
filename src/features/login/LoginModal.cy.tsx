import { mount } from 'cypress/react';
import { MemoryRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { AuthProvider } from '../../context/AuthContext'; // Adjust path as needed
import LoginModal from './LoginModal';

describe('<LoginModal />', () => {
  it('renders and allows input', () => {
    const onClose = cy.stub().as('onClose');
    mount(
      <MantineProvider>
        <AuthProvider>
          <MemoryRouter>
            <LoginModal isOpen={true} onClose={onClose} />
          </MemoryRouter>
        </AuthProvider>
      </MantineProvider>
    );
    cy.contains('Login').should('be.visible');
    cy.get('input[name="username"]').type('testuser').should('have.value', 'testuser');
    cy.get('input[name="password"]').type('testpass').should('have.value', 'testpass');
    cy.contains('button', 'Login').should('be.visible');
  });

  it('calls onClose when closed', () => {
    const onClose = cy.stub().as('onClose');
    mount(
      <MantineProvider>
        <AuthProvider>
          <MemoryRouter>
            <LoginModal isOpen={true} onClose={onClose} />
          </MemoryRouter>
        </AuthProvider>
      </MantineProvider>
    );
    cy.get('[data-close-button], .mantine-Modal-close').first().click({ force: true });
    cy.get('@onClose').should('have.been.called');
  });
});

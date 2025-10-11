import React from 'react';
import { Outlet } from 'react-router-dom';
import { AppShell, Flex, Container } from '@mantine/core';
import NavBar from './NavBar';
import Footer from './Footer';

const Layout: React.FC = () => {
  return (
    <AppShell header={{ height: 80 }} footer={{ height: 60 }} padding="md">
      <AppShell.Header>
        <Container size="80%" style={{ maxWidth: '1680px' }}>
          <NavBar />
        </Container>
      </AppShell.Header>
      <AppShell.Main>
        <Container size="80%" style={{ maxWidth: '1680px' }}>
          <Flex justify="center" align="center" mih="100%">
            <Outlet />
          </Flex>
        </Container>
      </AppShell.Main>
      <AppShell.Footer>
        <Container size="80%" style={{ maxWidth: '1680px' }}>
          <Footer />
        </Container>
      </AppShell.Footer>
    </AppShell>
  );
};

export default Layout;

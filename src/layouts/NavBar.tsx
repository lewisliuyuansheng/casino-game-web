import React from 'react';
import { Group, Title, Anchor, Button, Container, Image } from '@mantine/core';
import { Link } from 'react-router-dom';
import { useAuth } from '../features/auth/useAuth';
import { useAuthModals } from '../features/auth/useAuthModals';
import LoginModal from '../features/login/LoginModal';
import RegisterModal from '../features/register/RegisterModal';

const NavBar: React.FC = () => {
  const { isAuthenticated, handleLogout } = useAuth();
  const {
    isLoginModalOpen,
    isRegisterModalOpen,
    openLoginModal,
    closeLoginModal,
    openRegisterModal,
    closeRegisterModal,
  } = useAuthModals();

  return (
    <Container size="80%" px="lg" style={{ maxWidth: '1680px' }} h={80}>
      <Group h="100%" px="md" justify="space-between" align="center">
        <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Image
            src="https://www.omegagaming.world/wp-content/uploads/2024/12/1.1-1png.png"
            radius="md"
            h={80}
            w="auto"
            fit="contain"
          />
          <Title order={2}>OMEGA Gaming</Title>
        </span>
        {isAuthenticated && <Title order={4}>Hello {localStorage.getItem('username')},</Title>}
        <Group gap="md">
          <Anchor component={Link} to="/" size="sm">
            Home
          </Anchor>
          <Anchor component={Link} to="/games" size="sm">
            Games
          </Anchor>
          <Anchor component={Link} to="/blogs" size="sm">
            Blogs
          </Anchor>

          {isAuthenticated ? (
            <Button onClick={handleLogout} variant="subtle" size="sm">
              Logout
            </Button>
          ) : (
            <>
              <Anchor onClick={openLoginModal} size="sm">
                Login
              </Anchor>
              <Anchor onClick={openRegisterModal} size="sm">
                Register
              </Anchor>
            </>
          )}
        </Group>
      </Group>

      <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} />
      <RegisterModal isOpen={isRegisterModalOpen} onClose={closeRegisterModal} />
    </Container>
  );
};

export default NavBar;

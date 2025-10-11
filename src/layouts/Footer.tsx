import React from 'react';
import { Anchor, Text, Group, Container } from '@mantine/core';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <Container size="80%" style={{ maxWidth: '1920px' }}>
      <Group justify="center" p="md">
        <Text size="sm">&copy; {new Date().getFullYear()} Casino Games. All rights reserved.</Text>
        <Group gap="md">
          <Anchor component={Link} to="/" size="sm">
            Home
          </Anchor>
          <Anchor component={Link} to="/games" size="sm">
            Games
          </Anchor>
          <Anchor component={Link} to="/blogs" size="sm">
            Blog
          </Anchor>
        </Group>
      </Group>
    </Container>
  );
};

export default Footer;

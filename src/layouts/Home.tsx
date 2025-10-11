import React from 'react';
import { Container, Title, Text, SimpleGrid, Paper, Anchor } from '@mantine/core';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <Container size="lg" p="md">
      <Title order={1} mb="lg">
        Welcome to Casino Games
      </Title>
      <Text size="lg" mb="lg">
        Explore our collection of games, please log in to access exclusive features!
      </Text>
      <SimpleGrid cols={1} spacing="md">
        <Paper shadow="sm" p="md" withBorder h={200}>
          <Title order={2} size="h3" mb="sm">
            Top Games
          </Title>
          <Text>Dive into our exciting games and challenge yourself with fun activities.</Text>
          <Anchor component={Link} to="/games" mb="lg" display="inline-block">
            Exploring Games
          </Anchor>
        </Paper>
        <Paper shadow="sm" p="md" withBorder h={200}>
          <Title order={2} size="h3" mb="sm">
            Featured Blogs
          </Title>
          <Text>
            Check out our latest blog posts to stay updated with the latest news and insights.
          </Text>
          <Anchor component={Link} to="/blogs" mb="lg" display="inline-block">
            Exploring Blogs
          </Anchor>
        </Paper>
      </SimpleGrid>
    </Container>
  );
};

export default Home;

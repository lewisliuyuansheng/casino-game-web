import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGames } from './useGames';
import type { Game } from './typeGames';
import { Container, Title, Center, SimpleGrid, Card, Text, Button, Image, Flex, TextInput } from '@mantine/core';

const GameList: React.FC = () => {
  const { games, loading, error, search } = useGames();
  const [visibleCount, setVisibleCount] = useState(8);
  const [searchTerm, setSearchTerm] = useState('');

  if (loading)
    return (
      <Container p="md">
        <Text>Loading...</Text>
      </Container>
    );
  if (error)
    return (
      <Container p="md">
        <Text c="red">{error}</Text>
      </Container>
    );

  const visibleGames = games.slice(0, visibleCount);

  const handleSearch = () => {
    search(searchTerm);
    setVisibleCount(8); // Reset to initial load
  };
  

  return (
    <Container size="lg" p="md" w="100%">
      <Flex mb="lg" align="center">
        <Title order={1} flex={1}>
          Games
        </Title>
        <Flex w="50%" mx="auto" justify="flex-end">
          <TextInput
            placeholder="Search games..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.currentTarget.value)}
            onKeyPress={(event) => event.key === 'Enter' && handleSearch()}
            style={{ flex: 1 }}
          />
          <Button onClick={handleSearch}>Search</Button>
        </Flex>
      </Flex>
      <SimpleGrid spacing="md" cols={4}>
        {visibleGames.map((game: Game) => (
          <div>
            <Card shadow="sm" padding="md" component={Link} to={`/games/${game.id}`} withBorder>
              <Title order={2} size="h3" mb="sm">
                {game.name}
              </Title>
              {game.url ? (
                <Image src={game.url} alt={game.name} height={150} mb="sm" />
              ) : (
                <Text mb="sm">No image available</Text>
              )}
              <Text lineClamp={3}>{game.description}</Text>
            </Card>
          </div>
        ))}
      </SimpleGrid>
      { games.length === 0 && (
        <Center h={200}>No games found.</Center>
      )}
      {visibleCount < games.length && (
        <Button
          mt="md"
          onClick={() => setVisibleCount((prev) => prev + 8)}
          variant="outline"
        >
          See More
        </Button>
      )}
    </Container>
  );
};

export default GameList;
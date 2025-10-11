import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useGames } from './useGames';
import type { Game } from './typeGames';
import { Container, Title, Center, SimpleGrid, Card, Text, Button, Image, Flex, TextInput } from '@mantine/core';

const PAGE_SIZE = 8;

const GameList: React.FC = () => {
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [allGames, setAllGames] = useState<Game[]>([]);
  const { games, loading, error, totalPages } = useGames({
    page,
    size: PAGE_SIZE,
    sortBy: 'id',
    direction: 'desc',
    filter: searchTerm,
  });

  // When games or page or searchTerm changes, update allGames
  useEffect(() => {
    if (page === 0) {
      setAllGames(games);
    } else if (page > 0 && games.length > 0) {
      setAllGames(prev => {
        // Prevent duplicates by checking IDs
        const existingIds = new Set(prev.map(g => g.id));
        const newGames = games.filter(g => !existingIds.has(g.id));
        return [...prev, ...newGames];
      });
    }
  }, [games, page]);

  // When searchTerm changes, reset page and allGames
  useEffect(() => {
    setPage(0);
    setAllGames([]);
  }, [searchTerm]);

  const handleSearch = () => {
    setPage(0);
    setAllGames([]);
    setSearchTerm(inputValue);
  };

  if (loading && page === 0)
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

  return (
    <Container size="lg" p="md" w="100%">
      <Flex mb="lg" align="center">
        <Title order={1} flex={1}>
          Games
        </Title>
        <Flex w="50%" mx="auto" justify="flex-end">
          <TextInput
            placeholder="Search games..."
            value={inputValue}
            onChange={(event) => setInputValue(event.currentTarget.value)}
            onKeyDown={(event) => event.key === 'Enter' && handleSearch()}
            style={{ flex: 1 }}
          />
          <Button onClick={handleSearch}>Search</Button>
        </Flex>
      </Flex>
      <SimpleGrid spacing="md" cols={4}>
        {allGames.map((game: Game) => (
          <div key={game.id}>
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
      {allGames.length === 0 && !loading && (
        <Center h={200}>No games found.</Center>
      )}
      <Flex justify="center" mt="md" gap="md">
        {(page + 1 < totalPages) && (
          <Button
            onClick={() => setPage((prev) => prev + 1)}
            loading={loading}
            variant="outline"
          >
            See More
          </Button>
        )}
      </Flex>
    </Container>
  );
};

export default GameList;
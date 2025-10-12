import React from 'react';
import { useGame } from './useGame';
import { Link } from 'react-router-dom';
import { Container, Title, Text, Stack, Image, Button, Grid, Breadcrumbs } from '@mantine/core';
import { useDispatch, useSelector } from 'react-redux';
import { showNotification } from '@mantine/notifications';
import { setBalance } from '../../redux/userSlice';

const GameDetails: React.FC = () => {
  const { game, loading, error } = useGame();
  const dispatch = useDispatch();
  const balance = useSelector((state: any) => state.user.balance);

  if (loading)
    return (
      <Container p="md">
        <Text>Loading...</Text>
      </Container>
    );
  if (error || !game)
    return (
      <Container p="md">
        <Text c="red">{error || 'Game not found'}</Text>
      </Container>
    );

  const { name, description, url, minBet, maxBet, winningMultiplier, chanceOfWinning } = game;
  const bet25 = Math.floor(minBet + (maxBet - minBet) * 0.25);
  const bet50 = Math.floor(minBet + (maxBet - minBet) * 0.5);

  const placeBet = (amount: number) => {
    if (amount > balance) {
      showNotification({
        title: 'Error',
        message: 'Insufficient balance',
        color: 'red',
      });
      return;
    }

    const random = Math.random();
    const win = random <= chanceOfWinning;
    const newBalance = win ? balance + amount * (winningMultiplier - 1) : balance - amount;
    dispatch(setBalance(newBalance));

    showNotification({
      title: win ? 'Win!' : 'Loss',
      message: win
        ? `You won $${amount * (winningMultiplier - 1)}! New balance: $${newBalance}`
        : `You lost $${amount}. New balance: $${newBalance}`,
      color: win ? 'green' : 'red',
    });
  };

  return (
    <Container size="lg" p="md">
      <Stack>
        <Breadcrumbs>
          <Link to="/games" style={{ textDecoration: 'none', color: 'inherit' }}>
            Games
          </Link>
          <Text>Game Details</Text>
        </Breadcrumbs>
        <Title order={1}>{name}</Title>
        <Text>{description}</Text>
        {url && (
          <Image src={url} alt={name} height={300} style={{ maxWidth: '100%', height: 'auto' }} />
        )}
        <Text>Current Balance: ${balance.toFixed(2)}</Text>
        <Grid gutter="md">
          <Grid.Col span={3}>
            <Button onClick={() => placeBet(minBet)} fullWidth>
              Bet ${minBet}
            </Button>
          </Grid.Col>
          <Grid.Col span={3}>
            <Button onClick={() => placeBet(bet25)} fullWidth>
              Bet ${bet25}
            </Button>
          </Grid.Col>
          <Grid.Col span={3}>
            <Button onClick={() => placeBet(bet50)} fullWidth>
              Bet ${bet50}
            </Button>
          </Grid.Col>
          <Grid.Col span={3}>
            <Button onClick={() => placeBet(maxBet)} fullWidth>
              Bet ${maxBet}
            </Button>
          </Grid.Col>
        </Grid>
      </Stack>
    </Container>
  );
};

export default GameDetails;

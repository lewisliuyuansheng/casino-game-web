import React from 'react';
import { Link } from 'react-router-dom';
import { useBlogPosts } from './useBlogPosts';
import type { BlogPost } from './typeBlogs';
import { Container, Title, Grid, Card, Text } from '@mantine/core';

const BlogList: React.FC = () => {
  const { posts, loading, error } = useBlogPosts();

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

  return (
    <Container size="lg" p="md">
      <Title order={1} mb="lg">
        Blogs
      </Title>
      <Grid gutter="md">
        {posts.map((post: BlogPost) => (
          <Grid.Col key={post.id} span={{ base: 12, sm: 6, lg: 3 }}>
            <Card shadow="sm" padding="md" component={Link} to={`/blogs/${post.id}`} withBorder>
              <Title order={2} size="h3" mb="sm">
                {post.title}
              </Title>
              <Text lineClamp={3}>{post.body}</Text>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    </Container>
  );
};

export default BlogList;

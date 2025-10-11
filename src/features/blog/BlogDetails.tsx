import React from 'react';
import { useBlogPost } from './useBlogPost';
import { Link } from 'react-router-dom';
import { Container, Title, Text, Anchor } from '@mantine/core';

const BlogDetails: React.FC = () => {
  const { post, loading, error } = useBlogPost();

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
  if (!post)
    return (
      <Container p="md">
        <Text>Post not found</Text>
      </Container>
    );

  return (
    <Container size="lg" p="md">
      <Anchor component={Link} to="/blogs" mb="lg" display="inline-block">
        ← Back to Blogs
      </Anchor>
      <Title order={1} mb="lg">
        {post.title}
      </Title>
      <Text size="lg">{post.body}</Text>
    </Container>
  );
};

export default BlogDetails;


import { Post, PostsService } from './posts.service';

describe('PostsService', () => {
  let postsService: PostsService;

  const post: Omit<Post, 'id' | 'date'> = {
    text: 'Mocked post',
  };

  beforeEach(async () => {
    postsService = new PostsService();
    postsService.create({ text: 'Some pre-existing post' });
  });

  it('should add a new post', () => {
    const date = new Date('2026-01-01T12:00:00.000Z');

    jest.useFakeTimers();
    jest.setSystemTime(date);

    try {
      const createdPost = postsService.create(post);

      expect(createdPost).toEqual({
        id: '2',
        text: 'Mocked post',
        date: date.toISOString(),
      });

      expect(postsService.find('2')).toEqual(createdPost);

      const nextPost = postsService.create({
        text: 'Another post',
      });

      expect(nextPost.id).toBe('3');
    } finally {
      jest.useRealTimers();
    }
  });

  it('should find a post', () => {
    const createdPost = postsService.create(post);

    expect(postsService.find('1')).toEqual({
      id: '1',
      text: 'Some pre-existing post',
      date: expect.any(String),
    });

    expect(postsService.find('2')).toEqual(createdPost);
    expect(postsService.find('999')).toBeUndefined();
  });
});

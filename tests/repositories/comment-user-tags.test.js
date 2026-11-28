import { describe, expect, jest, test } from '@jest/globals';
import UsersRepository from '../../src/repositories/users.repository.js';

describe('comment author lookup', () => {
  test('selects only IDs and tags for the requested users', async () => {
    const query = {
      select: jest.fn().mockReturnThis(),
      in: jest.fn().mockResolvedValue({ data: [{ id: 2, tag: 'explorer' }], error: null })
    };
    const client = { from: jest.fn().mockReturnValue(query) };
    const repo = new UsersRepository({ userClient: client });

    await expect(repo.getUserTagsByIds([2, 3])).resolves.toEqual([{ id: 2, tag: 'explorer' }]);
    expect(client.from).toHaveBeenCalledWith('users');
    expect(query.select).toHaveBeenCalledWith('id,tag');
    expect(query.in).toHaveBeenCalledWith('id', [2, 3]);
  });

  test('propagates database errors', async () => {
    const query = {
      select: jest.fn().mockReturnThis(),
      in: jest.fn().mockResolvedValue({ data: null, error: { message: 'lookup failed' } })
    };
    const repo = new UsersRepository({ userClient: { from: jest.fn().mockReturnValue(query) } });

    await expect(repo.getUserTagsByIds([2])).rejects.toMatchObject({ statusCode: 500, message: 'lookup failed' });
  });
});

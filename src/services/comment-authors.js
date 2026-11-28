import usersRepository from '../repositories/users.repository.js';
import { userClient } from '../config/supabase.js';

const usersRepo = new usersRepository({ userClient });

export async function withCommentAuthorTags(comments) {
  if (comments.length === 0) return comments;

  const ids = [...new Set(comments.map(comment => comment.userid))];
  const users = await usersRepo.getUserTagsByIds(ids);
  const tags = new Map(users.map(user => [String(user.id), user.tag]));

  return comments.map(comment => ({
    ...comment,
    user_tag: tags.get(String(comment.userid)) ?? null
  }));
}

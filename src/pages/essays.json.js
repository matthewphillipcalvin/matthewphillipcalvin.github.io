// The list of posts, published so the next build can start from it.
import { allPosts } from '../lib/essays.js';
export const GET = () => Response.json(allPosts);

export interface Post {
  id: string;
  imageUrl: string;
  caption: string;
  createdAt: string;
  author: string;
  likes: string;
}

export interface PostResponse {
  nextCursor: string;
  hasMore: boolean,
  items: Post[];
}

export interface Comment {
  id: string;
  postId: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface CommentResponse {
  postId: string;
  items: Comment[];
}
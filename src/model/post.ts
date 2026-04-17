export type Comment = {
  comment: string;
  username: string;
  image: string | undefined;
};

// Omit 이란 기존의 타입에서 하나의 컬럼을 빼는것.
// 여기서는 FullPost라는 타입에서 comment라는 타입을 빼주는 것이다.
export type SimplePost = Omit<FullPost, 'comments'> & {
  comments: number;
};

export type FullPost = {
  id: string;
  username: string;
  userImage: string;
  image: string;
  text: string;
  createdAt: string;
  likes: string[];
  comments: Comment[];
};

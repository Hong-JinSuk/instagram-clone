'use client';
import { ProfileUser } from '@/model/user';
import { useState } from 'react';
import PostGrid from './PostGrid';
import BookmarkIcon from './ui/icons/BookmarkIcon';
import HeartIcon from './ui/icons/HeartIcon';

type Props = {
  user: ProfileUser;
};

const tabs = [
  { type: 'posts', icon: <BookmarkIcon className="size-3" /> },
  { type: 'saved', icon: <BookmarkIcon className="size-3" /> },
  { type: 'liked', icon: <HeartIcon className="size-3" /> },
];

export default function UserPosts({ user }: Props) {
  const { username } = user;

  const [query, setQuery] = useState(tabs[0].type);

  return (
    <section>
      <ul className="flex justify-center uppercase">
        {tabs.map(({ type, icon }) => (
          <li
            key={type}
            onClick={() => setQuery(type)}
            className={`mx-12 p-4 cursor-pointer ${type === query && 'font-bold border-t'}`}
          >
            <button className="scale-150 md:scale-100">{icon}</button>
            <span className="hidden md:inline">{type}</span>
          </li>
        ))}
      </ul>
      <PostGrid username={username} query={query} />
    </section>
  );
}

'use client';

import useDebounce from '@/hooks/use-debounce';
import { SearchUser } from '@/model/user';
import { FormEvent, useState } from 'react';
import useSWR from 'swr';
import UserCard from './UserCard';

export default function UserSearch() {
  // /api/search/${keyword}
  // 검색하는 keyword가 있다면 /api/search/bob -> include username or name
  // 검색하는 keyowrd가 없다면 /api/search -> all users
  const [keyword, setKeyword] = useState<string>('');
  const debouncedKeyword = useDebounce(keyword, 1000);
  const {
    data: users = [],
    isLoading,
    error,
  } = useSWR<SearchUser[]>(`/api/search/${debouncedKeyword}`);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <section className="w-full flex flex-col items-center max-w-2xl">
      <form action="" onSubmit={onSubmit} className="w-full">
        <input
          type="text"
          className="w-full text-xl p-3 outline-none border border-gray-400 my-4"
          autoFocus
          placeholder="Search for user..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </form>
      {error && <p>무언가 잘못 되었음...</p>}
      {isLoading && <p>로딩중...</p>}
      {!error && !isLoading && users.length === 0 && <p>유저가없음...</p>}
      <ul className="w-full p-4">
        {users &&
          users.map((user) => (
            <li key={user.name}>
              <UserCard user={user} />
            </li>
          ))}
      </ul>
    </section>
  );
}

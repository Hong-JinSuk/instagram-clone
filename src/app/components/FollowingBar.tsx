'use client';

import useMe from '@/hooks/me';
import Link from 'next/link';
import { PropagateLoader } from 'react-spinners';
import Avatar from './ui/Avatar';
import ScrollableBar from './ui/ScrollableBar';

export default function FollowingBar() {
  const { user, isLoading: loading, setBookmark } = useMe();
  const users = user?.following && [
    ...user.following,
    ...user.following,
    ...user.following,
  ];

  return (
    <section className="w-full flex justify-center items-center p-4 shadow-sm shadow-neutral-300 mb-4 rounded-lg min-h-22.5 relative z-0">
      {loading ? (
        <PropagateLoader size={8} color="red" />
      ) : (
        (!users || users.length === 0) && <p>{`You don't have following`}</p>
      )}
      {users && users?.length > 0 && (
        <ScrollableBar>
          {users.map(({ image, username }, index) => (
            <div key={`${username}-${index}`}>
              <Link
                href={`/user/${username}`}
                className="flex flex-col items-center w-20"
              >
                <Avatar image={image} highlight />
                <p className="w-full text-center text-sm text-ellipsis overflow-hidden">
                  {username}
                </p>
              </Link>
            </div>
          ))}
        </ScrollableBar>
      )}
    </section>
  );
}

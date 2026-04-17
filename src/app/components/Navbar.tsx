'use client';

import { signIn, signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { JSX } from 'react';
import Avatar from './ui/Avatar';
import ColorButton from './ui/ColorButton';
import HomeFillIcon from './ui/icons/HomeFillIcon';
import HomeIcon from './ui/icons/HomeIcon';
import NewFillIcon from './ui/icons/NewFillIcon';
import NewIcon from './ui/icons/NewIcon';
import SearchFillIcon from './ui/icons/SearchFillIcon';
import SearchIcon from './ui/icons/SearchIcon';

type MenuType = {
  href: string;
  icon: JSX.Element;
  checkedIcon: JSX.Element;
};

const menu: MenuType[] = [
  {
    href: '/',
    icon: <HomeIcon />,
    checkedIcon: <HomeFillIcon />,
  },
  {
    href: '/search',
    icon: <SearchIcon />,
    checkedIcon: <SearchFillIcon />,
  },
  {
    href: '/new',
    icon: <NewIcon />,
    checkedIcon: <NewFillIcon />,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const user = session?.user;
  return (
    <div className="flex justify-between items-center px-6">
      <Link href={'/'}>
        <h1 className="font-bold">Instagram</h1>
      </Link>
      <nav>
        <ul className="flex gap-4 items-center p-4">
          {menu.map((item, index) => (
            <li key={index}>
              <Link href={item.href}>
                {pathname === item.href ? item.checkedIcon : item.icon}
              </Link>
            </li>
          ))}
          {user && (
            <li>
              <Link href={`/user/${user.username}`}>
                <Avatar image={user.image} size="small" highlight />
              </Link>
            </li>
          )}
          <li>
            {session ? (
              <ColorButton text={'Sign out'} onClick={signOut} />
            ) : (
              <ColorButton text="Sign in" onClick={signIn} />
            )}
          </li>
        </ul>
      </nav>
    </div>
  );
}

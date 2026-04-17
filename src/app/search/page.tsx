import { Metadata } from 'next';
import UserSearch from '../components/UserSearch';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'User Search',
  description: 'Search users to follow',
};

export default function Page() {
  return (
    <div className="w-full flex justify-center">
      <UserSearch />
    </div>
  );
}

import UserPosts from '@/app/components/UserPosts';
import UserProfile from '@/app/components/UserProfile';
import { getUserForProfile } from '@/service/user';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';

type Props = {
  params: Promise<{ username: string }>;
};

// 전달되는 username이 변경되지 않으면 캐시된 결과를 사용함.
const getUser = cache(async (username: string) => getUserForProfile(username));

export default async function UserPage({ params }: Props) {
  const { username } = await params;
  const user = await getUser(username);

  if (!user) {
    notFound();
  }

  return (
    <section className="w-full">
      <UserProfile user={user} />
      <UserPosts user={user} />
    </section>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const user = await getUser(username);

  return {
    title: `${user.name} (@${user.username}) · Instagram Photos`,
    description: `${user.name}'s all Instagram posts`,
  };
}

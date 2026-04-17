import { authOptions } from '@/pages/api/auth/[[...nextauth]]';
import { getPost } from '@/service/post';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, context: Context) {
  const session = await getServerSession(authOptions);
  const user = session?.user;
  const { id } = await context.params;

  if (!user) {
    return new Response('Authentication Error', { status: 401 });
  }

  return getPost(id).then((data) => NextResponse.json(data));
}

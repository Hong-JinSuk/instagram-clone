import { getLikedOf, getPostsOf, getSavedPostsOf } from '@/service/post';
import { NextRequest, NextResponse } from 'next/server';

type Context = {
  params: Promise<{
    slug: string[];
  }>;
};

export async function GET(_: NextRequest, context: Context) {
  const { slug } = await context.params;

  console.log('slug : ', slug);

  if (!slug || !Array.isArray(slug) || slug.length < 2) {
    return new NextResponse('Bad Request', { status: 400 });
  }

  const [username, query] = slug;

  let request = getPostsOf;
  if (query === 'saved') {
    request = getSavedPostsOf;
  } else if (query === 'liked') {
    request = getLikedOf;
  }

  return request(username).then((data) => NextResponse.json(data));
}

import { searchUsers } from '@/service/user';
import { NextResponse } from 'next/server';

// 이렇게 안하면 SSG 렌더링이 되는데, 그러면 검색할 때, 사용자가 추가된 상태여도 추가된 사용자를 받아오지 못한다.
export const dynamic = 'force-dynamic';

export async function GET() {
  return searchUsers().then((data) => NextResponse.json(data));
}

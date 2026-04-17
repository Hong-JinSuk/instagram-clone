import { createClient } from '@sanity/client';
import { createImageUrlBuilder, SanityImageSource } from '@sanity/image-url';

export const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: process.env.SANITY_DATASET_NM,
  useCdn: false, // 동적 데이터라 캐시 X
  apiVersion: '2026-02-27', // 최신 api를 위해서 현재 날자를 기입
  token: process.env.SANITY_TOKEN, // 데이터를 사용하고 수정한다면 설정
});

const builder = createImageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source).width(800).url();
}

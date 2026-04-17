import dynamic from 'next/dynamic';

// 브라우저에 background-color 가 없는 문제로 인해 ssr을 꺼야함.
const GridLoader = dynamic(
  () => import('react-spinners').then((mod) => mod.GridLoader), // 다이나믹이 실행되면 react-spinners 를 import 해서 그 중에 GridLoader를 가져온다.
  { ssr: false }, // 서버에서 미리 렌더링 X
);

type Props = {
  color?: string;
};

export default function GridSpinner({ color = 'red' }: Props) {
  return <GridLoader color={color} />;
}

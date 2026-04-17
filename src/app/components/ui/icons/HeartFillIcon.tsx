import { AiFillHeart } from 'react-icons/ai';

type Props = {
  className?: string;
};

export default function HeartFillIcon({ className }: Props) {
  return <AiFillHeart className={className || 'size-6'} color="red" />;
}

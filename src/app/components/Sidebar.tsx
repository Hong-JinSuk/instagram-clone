import { AuthUser } from '@/model/user';
import Avatar from './ui/Avatar';

type Props = {
  user: AuthUser;
};

export default function Sidebar({ user }: Props) {
  const { name, username, image } = user;

  return (
    <>
      <div className="flex items-center">
        {image && <Avatar image={image} size="medium" />}
        <div className="ml-4">
          <p className="font-bold">{username}</p>
          <p className="text-lg text-neutral-500">{name}</p>
        </div>
      </div>
      <p className="text-sm text-neutral-500 mt-8">
        About · Help · Press · API · Jobs · Privacy · Terms · Location ·
        Langauage
      </p>
      <p className="font-bold text-sm mt-8 text-neutral-500">
        @copyRight INSTAGRAM from METAL
      </p>
    </>
  );
}

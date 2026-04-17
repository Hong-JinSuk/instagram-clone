'use client';

import { ClientSafeProvider, signIn } from 'next-auth/react';
import ColorButton from './ui/ColorButton';

type Props = {
  providers: Record<string, ClientSafeProvider>;
  callbackUrl: string;
};

export default function Signin({ providers, callbackUrl }: Props) {
  return (
    <ul>
      {Object.values(providers).map(({ name, id }) => (
        <li key={id}>
          <ColorButton
            text={`Sign In With ${name}`}
            onClick={() => signIn(id, { callbackUrl })}
            size="big"
          />
        </li>
      ))}
    </ul>
  );
}

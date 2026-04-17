'use client';

import Signin from '@/app/components/Signin';
import { GetServerSidePropsContext } from 'next';
import { getServerSession } from 'next-auth';
import { getProviders } from 'next-auth/react';
import { authOptions } from '../[[...nextauth]]';

export default async function SignInPage(context: GetServerSidePropsContext) {
  const session = await getServerSession(context.req, context.res, authOptions);

  if (session) {
    return { redirect: { destination: '/' } };
  }

  const providers = (await getProviders()) ?? {};

  return <Signin providers={providers} callbackUrl="" />;
}

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthForm from '@/app/components/auth/AuthForm';
import { signIn } from '@/lib/api';
import { saveToken, isAuthenticated } from '@/lib/auth';

export default function SignInPage() {
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated()) router.replace('/');
  }, [router]);

  async function handleSignIn(email: string, password: string) {
    const data = await signIn(email, password);
    saveToken(data.access_token);
    router.push('/');
  }

  return (
    <AuthForm
      title="Sign in to your account"
      submitLabel="Sign in"
      onSubmit={handleSignIn}
      footerText="Don't have an account?"
      footerLinkLabel="Sign up"
      footerLinkHref="/sign-up/"
    />
  );
}

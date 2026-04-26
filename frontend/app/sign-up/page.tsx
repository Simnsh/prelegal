'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthForm from '@/app/components/auth/AuthForm';
import { signUp } from '@/lib/api';
import { saveToken, isAuthenticated } from '@/lib/auth';

export default function SignUpPage() {
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated()) router.replace('/');
  }, [router]);

  async function handleSignUp(email: string, password: string) {
    const data = await signUp(email, password);
    saveToken(data.access_token);
    router.push('/');
  }

  return (
    <AuthForm
      title="Create your account"
      submitLabel="Create account"
      onSubmit={handleSignUp}
      footerText="Already have an account?"
      footerLinkLabel="Sign in"
      footerLinkHref="/sign-in/"
    />
  );
}

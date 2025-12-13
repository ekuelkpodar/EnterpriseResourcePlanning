import { redirect } from 'next/navigation';

export default function LoginPage() {
  // For now, instruct user to use seeded credentials.
  if (typeof window !== 'undefined') {
    // In a real app we would handle auth; placeholder redirect to dashboard.
    redirect('/');
  }
  return null;
}

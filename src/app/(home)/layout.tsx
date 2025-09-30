import { AuthGuard } from '@/components/auth-guard';

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return <AuthGuard>{children}</AuthGuard>;
}

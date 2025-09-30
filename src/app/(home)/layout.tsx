import { AuthGuard } from '@/components/auth-guard';
import Navbar from '@/components/ui/navbar';
import { Container } from '@chakra-ui/react';

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <AuthGuard>
      <Container>
        {children}
        <Navbar />
      </Container>
    </AuthGuard>
  );
}

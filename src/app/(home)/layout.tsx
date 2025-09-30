import { AuthGuard } from '@/components/auth-guard';
import Navbar from '@/components/ui/navbar';
import { Box, Container } from '@chakra-ui/react';

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <AuthGuard>
      <Box h="100vh">
        <Container>
          {children}
          <Navbar />
        </Container>
      </Box>
    </AuthGuard>
  );
}

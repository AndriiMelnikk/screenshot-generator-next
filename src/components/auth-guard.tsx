'use client';

import { useLayoutEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PATH } from '@/constants/paths';
import { STORAGE_KEYS } from '@/constants/storage';
import { Box } from '@chakra-ui/react';
import LoaderComponent from './ui/my-loader';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useLayoutEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);

    if (!token) {
      router.replace(PATH.login);
      return;
    }

    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <Box position="relative" h="100vh">
        <LoaderComponent />
      </Box>
    );
  }

  return <>{children}</>;
}

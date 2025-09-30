'use client';

import { toaster } from '@/components/ui-settings/toaster';
import { API_PATH } from '@/constants/paths';
import { fetchWithAuth } from '@/services/auth';
import { Box } from '@chakra-ui/react';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    fetchWithAuth(API_PATH.me)
      .then((res) => {
        console.log(res, 'все ок');
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : 'Сталася невідома помилка';

        toaster.create({
          description: message,
          type: 'error',
          closable: true,
        });
      });
  }, []);
  return (
    <Box position="relative" h="100vh">
      Home
    </Box>
  );
}

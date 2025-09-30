'use client';

import { AbsoluteCenter, Box, Button, Input, Stack } from '@chakra-ui/react';
import { PATH } from '@/constants/paths';
import { useState } from 'react';
import { login } from '@/services/auth';
import { useRouter } from 'next/navigation';
import LoaderComponent from '@/components/ui/loader';
import { toaster } from '@/components/ui-settings/toaster';

export default function Home() {
  const [name, setName] = useState('Андрій Мельник');
  const [password, setPassword] = useState('12345');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);

    try {
      await login(name, password);
      router.push(PATH.home);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Сталася невідома помилка';

      toaster.create({
        description: message,
        type: 'error',
        closable: true,
      });

      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box position="relative" h="100vh">
        <LoaderComponent />
      </Box>
    );
  }

  return (
    <Box position="relative" h="100vh">
      <AbsoluteCenter>
        <Stack gap="3">
          <Input
            value={name}
            placeholder="Ім'я користувача"
            variant="outline"
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            value={password}
            placeholder="Пароль"
            variant="outline"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button onClick={handleLogin}>Увійти</Button>
        </Stack>
      </AbsoluteCenter>
    </Box>
  );
}

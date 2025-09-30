'use client';

import { PATH } from '@/constants/paths';
import { login } from '@/services/auth';
import { Button, Input, Stack, Text } from '@chakra-ui/react';
import { useState } from 'react';
import { toaster } from '../ui-settings/toaster';
import { useRouter } from 'next/navigation';

const SignIn = () => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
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

  return (
    <Stack gap="3">
      <Text textAlign="center" marginBottom="10px" textStyle="3xl">
        Вхід
      </Text>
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
      <Button onClick={handleLogin} loading={loading}>
        Увійти
      </Button>
    </Stack>
  );
};

export default SignIn;

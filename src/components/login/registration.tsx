'use client';

import { Alert, Button, CloseButton, Dialog, Input, Portal, Stack } from '@chakra-ui/react';
import { useState } from 'react';

import s from './style.module.css';
import { register } from '@/services/auth';
import { toaster } from '../ui-settings/toaster';
import { useRouter } from 'next/navigation';
import { PATH } from '@/constants/paths';

const Registratoin = () => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);
    try {
      await register(name, password);
      router.push(PATH.home);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
      toaster.create({
        description: message,
        type: 'error',
        closable: true,
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button variant="outline" size="sm" colorPalette="blue" className={s.bnt_register}>
          Зареєструватись
        </Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Реєатрація</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Stack gap="3">
                <Alert.Root status="warning" title="Попередження">
                  <Alert.Indicator />
                  <Alert.Title>Пароль не можна змінити в майбутньому</Alert.Title>
                </Alert.Root>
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
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </Stack>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline">Скасувати</Button>
              </Dialog.ActionTrigger>
              <Button loading={loading} onClick={handleLogin}>
                Зареєструватись
              </Button>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default Registratoin;

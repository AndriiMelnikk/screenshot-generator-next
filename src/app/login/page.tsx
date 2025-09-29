'use client';

import { AbsoluteCenter, Box, Button, HStack, Input, Stack } from '@chakra-ui/react';

export default function Home() {
  return (
    <Box position="relative" h="100vh">
      <AbsoluteCenter>
        <Stack gap="3">
          <Input placeholder="Ім'я користувача" variant="outline" />
          <Input placeholder="Пароль" variant="outline" type="password" />
          <Button>Увійти</Button>
        </Stack>
      </AbsoluteCenter>
    </Box>
  );
}

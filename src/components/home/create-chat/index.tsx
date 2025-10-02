'use client';
import React, { useState } from 'react';

import { Box, Text, Center, Grid, Stack, HStack, Avatar, Flex } from '@chakra-ui/react';
import ChagheProfiles from './chaghe-profiles';
import { Profile } from '@/types/profile';

const CreateChat = () => {
  const [selection, setSelection] = useState<Profile[]>([]);
  const [user, setUser] = useState<Profile | null>(null);

  const cleanUser = (selection_user: Profile[]) => {
    if (user && !selection_user.some((item) => item.id === user.id)) {
      setUser(null);
    }

    setSelection(selection_user);
  };

  return (
    <Box>
      <Center>
        <Text fontSize="2xl">Налаштування</Text>
      </Center>
      <ChagheProfiles
        selection={selection}
        setSelection={cleanUser}
        user={user}
        setUser={setUser}
      />
    </Box>
  );
};

export default CreateChat;

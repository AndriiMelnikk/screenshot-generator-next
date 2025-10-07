'use client';
import React, { Dispatch, SetStateAction, useState } from 'react';

import { Box, Flex } from '@chakra-ui/react';
import ChagheProfiles from './chaghe-profiles';
import { Profile } from '@/types/profile';
import Messages from './message';
import Sheet from './sheet';
import { DateType, MessageType } from '@/app/(home)/page';

type Props = {
  sheets: (MessageType | DateType)[][];
  selectedProfile: string | null;
  selectedSheet: number;
  setSelectedSheet: (el: number) => void;
  setSelectedProfile: (el: string | null) => void;
  setSheet: Dispatch<SetStateAction<(MessageType | DateType)[][]>>;
};

const CreateChat: React.FC<Props> = ({
  sheets,
  selectedProfile,
  selectedSheet,
  setSelectedSheet,
  setSelectedProfile,
  setSheet,
}) => {
  const [selection, setSelection] = useState<Profile[]>([]);

  const cleanUser = (selection_user: Profile[]) => {
    if (selectedProfile && !selection_user.some((item) => item.id === selectedProfile)) {
      setSelectedProfile(null);
    }

    setSelection(selection_user);
  };

  return (
    <Box>
      <Flex direction="column" gap="10px">
        <ChagheProfiles
          selection={selection}
          setSelection={cleanUser}
          setSelectedProfile={setSelectedProfile}
        />
        <Sheet sheets={sheets} setSelectedSheet={setSelectedSheet} setSheet={setSheet} />
        <Messages
          selectedSheet={selectedSheet}
          setSheet={setSheet}
          selectedProfile={selectedProfile}
          sheets={sheets}
          selection={selection}
        />
      </Flex>
    </Box>
  );
};

export default CreateChat;

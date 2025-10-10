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
  mainProfile?: string | null;
  selectedSheet: number;
  setSelectedSheet: (el: number) => void;
  setSelectedProfile: (el: string | null) => void;
  setMainProfile?: (el: string | null) => void;
  setSheet: Dispatch<SetStateAction<(MessageType | DateType)[][]>>;
};

const CreateChat: React.FC<Props> = ({
  sheets,
  selectedProfile,
  mainProfile = null,
  selectedSheet,
  setSelectedSheet,
  setSelectedProfile,
  setMainProfile = () => {},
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
          mainProfile={mainProfile || null}
          setMainProfile={setMainProfile || (() => {})}
        />
        <Sheet sheets={sheets} setSelectedSheet={setSelectedSheet} setSheet={setSheet} />
        <Messages
          selectedSheet={selectedSheet}
          setSheet={setSheet}
          selectedProfile={selectedProfile}
          sheets={sheets}
          selection={selection}
          mainProfile={mainProfile}
        />
      </Flex>
    </Box>
  );
};

export default CreateChat;

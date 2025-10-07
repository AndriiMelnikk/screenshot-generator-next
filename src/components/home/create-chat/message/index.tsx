'use client';
import React, { Dispatch, SetStateAction, useState } from 'react';

import { Box, Center, SegmentGroup } from '@chakra-ui/react';
import CompnentData from './data';
import CompnenStandart from './standart';
import CompnentForwarded from './forwarded';
import { DateType, MessageType } from '@/app/(home)/page';
import { toaster } from '@/components/ui-settings/toaster';
import { Profile } from '@/types/profile';

type Props = {
  sheets: (MessageType | DateType)[][];
  selectedSheet: number;
  selectedProfile: string | null;
  setSheet: Dispatch<SetStateAction<(MessageType | DateType)[][]>>;
  selection: Profile[];
};

const Messages: React.FC<Props> = ({
  selectedSheet,
  setSheet,
  selectedProfile,
  sheets,
  selection,
}) => {
  const [box, setBox] = useState<'Повідомлення' | 'Переслене повідомлення' | 'Встановити дату'>(
    'Повідомлення'
  );

  let timeLastSheet;

  const profile: Profile = JSON.parse(selectedProfile || '{}');
  const mainSheet = sheets[selectedSheet];
  const lastSheet = sheets[sheets.length - 1] || [];
  const lastSheet_0 = sheets[sheets.length - 2] || [];

  if (lastSheet.length) {
    timeLastSheet = lastSheet[lastSheet.length - 1]?.time;
  }

  if (lastSheet_0.length) {
    timeLastSheet = lastSheet_0[lastSheet_0.length - 1]?.time;
  }

  const addMessage = (message: MessageType | DateType, forwarded = false) => {
    setSheet((prevSheets) =>
      prevSheets.map((sheet, index) => {
        if (index !== selectedSheet) return sheet;

        if (sheet.length === 0) return [...sheet, message];

        if (!forwarded) return [...sheet, message];

        const lastMessage = sheet[sheet.length - 1];

        if (lastMessage.type !== 'message' || message.type !== 'message') {
          return [...sheet, message];
        }

        if (lastMessage.user.id === message.user.id) {
          const updatedLastMessage: MessageType = {
            ...lastMessage,
            forwarded: [
              ...(lastMessage.forwarded || []),
              ...(message.forwarded ? [message.forwarded[0]] : []),
            ],
          };

          return [...sheet.slice(0, -1), updatedLastMessage];
        } else {
          const newMessage: MessageType = {
            ...message,
            forwarded: message.forwarded ? [message.forwarded[0]] : [],
          };

          return [...sheet, newMessage];
        }
      })
    );
  };

  return (
    <Box>
      <Center>
        <SegmentGroup.Root
          value={box}
          onValueChange={(e) => {
            const allowedValues = [
              'Повідомлення',
              'Переслене повідомлення',
              'Встановити дату',
            ] as const;
            if (e.value && allowedValues.includes(e.value as (typeof allowedValues)[number])) {
              setBox(e.value as (typeof allowedValues)[number]);
            }
          }}
        >
          <SegmentGroup.Indicator />
          <SegmentGroup.Items
            items={['Повідомлення', 'Переслене повідомлення', 'Встановити дату']}
          />
        </SegmentGroup.Root>
      </Center>

      <Box mt="30px">
        {box === 'Повідомлення' && (
          <CompnenStandart
            addMessage={addMessage}
            profile={profile}
            sheet={mainSheet}
            timeLastSheet={timeLastSheet}
          />
        )}
        {box === 'Переслене повідомлення' && (
          <CompnentForwarded
            addMessage={addMessage}
            profile={profile}
            sheet={mainSheet}
            selection={selection}
            timeLastSheet={timeLastSheet}
          />
        )}
        {box === 'Встановити дату' && <CompnentData addMessage={addMessage} sheet={mainSheet} />}
      </Box>
    </Box>
  );
};

export default Messages;

// if (
//   forwarded &&
//   message.type === 'message' &&
//   message?.forwarded &&
//   message?.forwarded[0].type === 'message'
// ) {
//   // const user
//   console.log('додати переслане повідомлення');
//   const forwarded_message = message.forwarded[0];
//   // console.log(message.forwarded[0].user.id);
//   setSheet((prevSheets) => {
//     console.log(prevSheets);
//     const _sheet = prevSheets[prevSheets.length - 1];
//     const _last_message = _sheet[_sheet.length - 1];
//     console.log(_last_message);

//     if (!_last_message) {
//       console.log('немає повідомленння');
//       return [[message]];
//     } else {
//       console.log('є повідомленння, додати ще 1');

//       return [[message]];

//       // return prevSheets.map((sheet, index) =>
//       //   index === selectedSheet ? [...(sheet ?? []), message] : sheet
//       // );
//     }
//   });
// } else {
//   setSheet((prevSheets) =>
//     prevSheets.map((sheet, index) =>
//       index === selectedSheet ? [...(sheet ?? []), message] : sheet
//     )
//   );
// }

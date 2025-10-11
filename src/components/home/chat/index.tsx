import React from 'react';

import MessageComponent from '@/components/home/chat/mesaage';
import { Box, Flex, For } from '@chakra-ui/react';
import DateComponent from './date';
import { DateType, MessageType } from '@/app/(home)/page';

interface ChatProps {
  messages: (MessageType | DateType)[];
}

const Chat = React.forwardRef<HTMLDivElement, ChatProps>(({ messages }, ref) => {
  return (
    <Box overflow="auto" height="80vh" width="100%" border="1px solid silver" borderRadius="20px">
      <div ref={ref}>
        <Flex
          flexDirection="column"
          width="100%"
          p="12px 35px 5px 42px"
          bg="#FFFFFF"
          borderRadius="12px"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
        >
          <For each={messages}>
            {(item, index) =>
              item.type == 'message' ? (
                <MessageComponent key={index} {...item} />
              ) : (
                <DateComponent key={`date-${index}`} text={item.text} />
              )
            }
          </For>
        </Flex>
      </div>
    </Box>
  );
});

Chat.displayName = 'Chat';

export default Chat;

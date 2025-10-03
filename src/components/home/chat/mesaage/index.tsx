import { Box, Flex } from '@chakra-ui/react';
import AvatarComponent from './avatar';
import HeaderComponent from './header';
import ContentComponent from './content';
import ForwardedComponent from './forwarded';
import { MessageType } from '@/app/(home)/page';

const MessageComponent: React.FC<MessageType> = ({
  user,
  text,
  img,
  timeAgo,
  reading,
  time,
  forwarded,
}) => {
  return (
    <Flex gap="8px" align="flex-start">
      <Box flex="0 0 40px">{user.view && <AvatarComponent user={user} />}</Box>

      <Flex flex="1" direction="column" gap="6px">
        {user.view && (
          <HeaderComponent user={user} timeAgo={timeAgo} reading={reading} time={time} />
        )}

        <ContentComponent text={text} img={img} />

        {forwarded?.length && (
          <ForwardedComponent forwarded={forwarded.filter((item) => item.type === 'message')} />
        )}
      </Flex>
    </Flex>
  );
};

export default MessageComponent;

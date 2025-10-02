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
  dayAgo,
  reading,
  time,
  forwarded,
}) => {
  return (
    <Flex gap="8px" align="flex-start">
      <Box flex="0 0 40px">{user && <AvatarComponent user={user} />}</Box>

      <Flex flex="1" direction="column" gap="6px">
        <HeaderComponent user={user} dayAgo={dayAgo} reading={reading} time={time} />
        <ContentComponent text={text} img={img} />

        {forwarded?.length && <ForwardedComponent forwarded={forwarded} />}
      </Flex>
    </Flex>
  );
};

export default MessageComponent;

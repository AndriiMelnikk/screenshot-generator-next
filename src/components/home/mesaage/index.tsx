import { Avatar, Box, Flex, Image, Text } from '@chakra-ui/react';
import { IoMdDoneAll } from 'react-icons/io';
import AvatarComponent from './avatar';
import HeaderComponent from './header';
import ContentComponent from './content';

interface Props {
  user?: {
    id: string;
    nikname: string;
    img: string;
  };
  text?: string;
  img?: string;
  dayAgo?: number;
  reading?: 'y' | 'n';
  time?: string;
}

const MessageComponent: React.FC<Props> = ({ user, text, img, dayAgo, reading, time }) => {
  return (
    <Flex width="505px" gap="10px" align="flex-start" zoom="0.8">
      <Box flex="0 0 40px">{user && <AvatarComponent user={user} />}</Box>

      <Flex flex="1" direction="column" gap="6px">
        <HeaderComponent user={user} dayAgo={dayAgo} reading={reading} time={time} />
        <ContentComponent text={text} img={img} />
      </Flex>
    </Flex>
  );
};

export default MessageComponent;

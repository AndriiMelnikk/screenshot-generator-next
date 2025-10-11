import { Box, Flex, Image, Text } from '@chakra-ui/react';

interface Props {
  text?: string;
  img?: string;
  forwarded?: boolean;
  user?: boolean;
  userView?: boolean;
}

const ContentComponent: React.FC<Props> = ({ text, img, forwarded, user, userView }) => {
  return (
    <Flex
      justify="space-between"
      align="flex-start"
      direction="column"
      ml={userView ? '0px' : '30px'}
    >
      {img && (
        <Box
          borderRadius="16px"
          border="none"
          overflow="hidden"
          width="auto"
          maxW="320px"
          minH="150px"
          maxH="300px"
          mb="12px"
          mt="6px"
        >
          <Image height="100%" width="100%" src={img} alt="photo" />
        </Box>
      )}

      {text && (
        <Text
          fontSize="12px"
          lineHeight="1.3"
          letterSpacing="-1px"
          color="#222"
          maxW={forwarded ? '335px' : '320px'}
          mt={forwarded ? '0px' : '-2px'}
          whiteSpace="pre-line"
          ml="-3px"
        >
          {text}
        </Text>
      )}
    </Flex>
  );
};

export default ContentComponent;

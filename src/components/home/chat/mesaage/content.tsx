import { Box, Flex, Image, Text } from '@chakra-ui/react';

interface Props {
  text?: string;
  img?: string;
  forwarded?: boolean;
  user?: boolean;
}

const ContentComponent: React.FC<Props> = ({ text, img, forwarded, user }) => {
  return (
    <Flex justify="space-between" align="flex-start" direction="column">
      {img && (
        <Box
          borderRadius="16px"
          border="none"
          overflow="hidden"
          width="auto"
          minH="150px"
          maxH="300px"
          mb="12px"
          mt="6px"
        >
          <Image height="100%" width="100%" src={img} alt="photo"/>
        </Box>
      )}

      {text && (
        <Text
          fontSize="14px"
          lineHeight="1.45"
          color="#222"
          maxW="520px"
          mt={forwarded && user ? '-2px' : '0'}
          whiteSpace="pre-line"
        >
          {text}
        </Text>
      )}
    </Flex>
  );
};

export default ContentComponent;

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
          borderRadius="20px"
          border="1px solid translate"
          borderColor="red.800"
          overflow="hidden"
          width="80%"
          minH="150px"
          maxH="300px"
          mb="15px"
          mt="5px"
        >
          <Image height="100%" width="100%" src={img}  alt="photo"/>
        </Box>
      )}

      {text && (
        <Text
          lineHeight="21px"
          letterSpacing="-1px"
          maxW="85%"
          marginTop={forwarded && user ? '-30px' : '-8px'}
          whiteSpace="pre-line"
        >
          {text}
        </Text>
      )}
    </Flex>
  );
};

export default ContentComponent;

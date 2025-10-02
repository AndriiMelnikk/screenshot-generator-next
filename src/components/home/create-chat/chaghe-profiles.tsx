import {
  Avatar,
  Button,
  CloseButton,
  Drawer,
  Flex,
  Grid,
  HStack,
  Portal,
  Stack,
  Text,
} from '@chakra-ui/react';
import ChagheProfilesTable from './chaghe-profiles-table';
import { Profile } from '@/types/profile';

type PropsDrawerComponent = {
  selection: Profile[];
  setSelection: (user: Profile[]) => void;
};

const DrawerComponent: React.FC<PropsDrawerComponent> = ({ selection, setSelection }) => {
  return (
    <Drawer.Root size="md">
      <Drawer.Trigger asChild>
        <Button variant="outline" size="sm">
          Обрати профілі
        </Button>
      </Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>Оберіть профілі з якими будете працювати</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body>
              <ChagheProfilesTable setSelection={setSelection} selection={selection} />
            </Drawer.Body>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};

type Props = {
  selection: Profile[];
  setUser: (user: Profile) => void;
  user: Profile | null;
  setSelection: (user: Profile[]) => void;
};

const ChagheProfiles: React.FC<Props> = ({ selection, setUser, user, setSelection }) => {
  return (
    <Grid templateColumns="1fr 200px" gap="6">
      <Flex gap="10px" flexWrap="wrap">
        {selection.map((item) => (
          <HStack
            key={item.id}
            backgroundColor={item.id == user?.id ? 'yellow.100' : 'white'}
            p="10px 20px"
            borderRadius="10px"
            onClick={() => setUser(item)}
            cursor="pointer"
          >
            <Avatar.Root>
              <Avatar.Fallback name={item.name} />
              <Avatar.Image src={item.img} />
            </Avatar.Root>
            <Stack gap="0">
              <Text fontWeight="medium">{item.name + ' ' + item.lastname}</Text>
            </Stack>
          </HStack>
        ))}
      </Flex>
      <DrawerComponent selection={selection} setSelection={setSelection} />
    </Grid>
  );
};

export default ChagheProfiles;

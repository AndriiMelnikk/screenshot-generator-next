import {
  Avatar,
  Button,
  Center,
  CloseButton,
  createListCollection,
  Drawer,
  Grid,
  HStack,
  ListCollection,
  Portal,
  Select,
  useSelectContext,
} from '@chakra-ui/react';
import ChagheProfilesTable from './chaghe-profiles-table';
import { Profile } from '@/types/profile';
import { useState } from 'react';

type PropsDrawerComponent = {
  selection: Profile[];
  setSelection: (user: Profile[]) => void;
};
type Props = {
  selection: Profile[];
  setSelection: (user: Profile[]) => void;
  setSelectedProfile: (user: string) => void;
};

type PropsSelectContainer = {
  members: ListCollection<Profile>;
  setSelectedProfile: (user: string) => void;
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

const SelectValue = () => {
  const select = useSelectContext();
  const items = select.selectedItems as Array<Profile>;
  if (!items.length) {
    return <Select.ValueText placeholder="Оберіть профіль"></Select.ValueText>;
  }
  const { name, img, lastname } = items[0];
  return (
    <Select.ValueText placeholder="Оберіть профіль">
      <HStack>
        <Avatar.Root shape="rounded" size="2xs">
          <Avatar.Image src={img} alt={name} />
          <Avatar.Fallback name={name} />
        </Avatar.Root>
        {name + ' ' + lastname}
      </HStack>
    </Select.ValueText>
  );
};

const SelectContainer: React.FC<PropsSelectContainer> = ({ members, setSelectedProfile }) => {
  const [value, setValue] = useState<any>();

  return (
    <Select.Root
      collection={members}
      size="sm"
      width="100%"
      positioning={{ sameWidth: true }}
      value={value ? [value] : []}
      onValueChange={(val) => {
        setValue(val.value[0]);
        setSelectedProfile(val.value[0]);
      }}
    >
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger>
          <SelectValue />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Select.Positioner>
        <Select.Content>
          {members.items.map((item) => (
            <Select.Item item={item} key={item.id} justifyContent="flex-start">
              <Avatar.Root shape="rounded" size="2xs">
                <Avatar.Image src={item.img} alt={item.name} />
                <Avatar.Fallback name={item.name} />
              </Avatar.Root>
              {item.name + ' ' + item.lastname}
              <Select.ItemIndicator />
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Positioner>
    </Select.Root>
  );
};

const ChagheProfiles: React.FC<Props> = ({ selection, setSelection, setSelectedProfile }) => {
  const members = createListCollection({
    items: selection,
    itemToString: (item) => item.name,
    itemToValue: (item) => JSON.stringify(item),
  });
  return (
    <Grid templateColumns="1fr 200px" gap="6">
      <SelectContainer members={members} setSelectedProfile={setSelectedProfile} />
      <DrawerComponent selection={selection} setSelection={setSelection} />
    </Grid>
  );
};

export default ChagheProfiles;

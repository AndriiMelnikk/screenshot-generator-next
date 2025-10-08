'use client';

import { Profile } from '@/types/profile';
import { Avatar, HStack, ListCollection, Select, useSelectContext } from '@chakra-ui/react';
import { useState } from 'react';

type PropsSelectContainer = {
  members: ListCollection<Profile>;
  setSelectedProfile: (user: string) => void;
  title?: string;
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

const SelectProfile: React.FC<PropsSelectContainer> = ({ members, setSelectedProfile, title }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [value, setValue] = useState<any>();

  return (
    <Select.Root
      collection={members}
      size="md"
      width="100%"
      positioning={{ sameWidth: true }}
      value={value ? [value] : []}
      onValueChange={(val) => {
        setValue(val.value[0]);
        setSelectedProfile(val.value[0]);
      }}
    >
      <Select.HiddenSelect />
      {title && <Select.Label>{title}</Select.Label>}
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

export default SelectProfile;

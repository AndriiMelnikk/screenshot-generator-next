'use client';
import { ListCollection, Portal, Select } from '@chakra-ui/react';
import { useState } from 'react';

type PropsSelectedStatuseMessage = {
  set: (el: string) => void;
  frameworks: ListCollection<{
    label: string;
    value: string;
  }>;
  title: string;
  placeholder: string;
};

const SelectedComponent: React.FC<PropsSelectedStatuseMessage> = ({
  frameworks,
  set,
  title,
  placeholder,
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [value, setValue] = useState<any>(frameworks.items[0].value);
  return (
    <Select.Root
      collection={frameworks}
      size="md"
      value={value ? [value] : []}
      onValueChange={(val) => {
        setValue(val.value[0]);
        set(val.value[0]);
      }}
    >
      <Select.HiddenSelect />
      <Select.Label>{title}</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder={placeholder} />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            {frameworks.items.map((framework) => (
              <Select.Item item={framework} key={framework.value}>
                {framework.label}
                <Select.ItemIndicator />
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  );
};

export default SelectedComponent;

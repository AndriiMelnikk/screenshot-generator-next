import { DateType, MessageType } from '@/app/(home)/page';
import { toaster } from '@/components/ui-settings/toaster';
import {
  Button,
  createListCollection,
  Grid,
  ListCollection,
  Portal,
  Select,
} from '@chakra-ui/react';
import { Dispatch, SetStateAction, useState } from 'react';

type Props = {
  sheets: (MessageType | DateType)[][];
  setSelectedSheet: (el: number) => void;
  setSheet: Dispatch<SetStateAction<(MessageType | DateType)[][]>>;
};

type PropsSelectScreenshot = {
  frameworks: ListCollection<{
    label: string;
    value: string;
  }>;
  setSelectedSheet: (el: number) => void;
};

const SelectScreenshot: React.FC<PropsSelectScreenshot> = ({ frameworks, setSelectedSheet }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [value, setValue] = useState<any>(frameworks.items[1].value);

  return (
    <Select.Root
      collection={frameworks}
      size="md"
      value={value ? [value] : []}
      onValueChange={(val) => {
        setValue(val.value[0]);
        setSelectedSheet(Number(val.value[0]));
      }}
    >
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Оберіть скріншот" />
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

const Sheet: React.FC<Props> = ({ sheets, setSelectedSheet, setSheet }) => {
  const sheet = sheets.map((el, index) => ({
    label: `Лист_${index + 1} (${el.length} шт.) `,
    value: String(index),
  }));

  const getTotalCount = (sheets: (MessageType | DateType)[][]): number => {
    return sheets.reduce((total, sheet) => {
      return total + sheet.reduce((sum) => sum + 1, 0);
    }, 0);
  };

  const frameworks = createListCollection({
    items: [{ label: `Всі повідомлення (${getTotalCount(sheets)} шт.)`, value: '-1' }, ...sheet],
  });

  const createSheet = () => {
    setSheet((el) => [...el, []]);
    toaster.create({
      description: 'Лист додадо',
      type: 'success',
      closable: true,
    });
  };

  return (
    <Grid templateColumns="1fr 200px" gap="6">
      <SelectScreenshot frameworks={frameworks} setSelectedSheet={setSelectedSheet} />
      <Button variant="outline" onClick={createSheet}>
        Новий лист
      </Button>
    </Grid>
  );
};

export default Sheet;

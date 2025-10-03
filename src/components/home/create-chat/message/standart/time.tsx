import { Field, Input, Textarea } from '@chakra-ui/react';

type Props = {
  value: string;
  setTime: (el: string) => void;
  valueTime: string;
};

const TimeComponent: React.FC<Props> = ({ value, setTime, valueTime }) => {
  return (
    <Field.Root>
      <Field.Label>Час повідомлення</Field.Label>
      <Input
        value={value}
        onChange={(e) => setTime(e.target.value)}
        placeholder={valueTime == 'absolute' ? '12:30' : '5'}
      />
    </Field.Root>
  );
};

export default TimeComponent;

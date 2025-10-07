import { Field, Input } from '@chakra-ui/react';

type Props = {
  value: string;
  setTime: (el: string) => void;
};

const TimeAgoComponent: React.FC<Props> = ({ value, setTime }) => {
  return (
    <Field.Root>
      <Field.Label>День повідомлення раніше</Field.Label>
      <Input value={value} onChange={(e) => setTime(e.target.value)} placeholder="10д" />
    </Field.Root>
  );
};

export default TimeAgoComponent;

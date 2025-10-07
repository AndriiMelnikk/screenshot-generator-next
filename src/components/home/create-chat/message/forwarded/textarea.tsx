import { Field, Textarea } from '@chakra-ui/react';

type Props = {
  value: string;
  setText: (el: string) => void;
};

const TextareaComponent: React.FC<Props> = ({ value, setText }) => {
  return (
    <Field.Root>
      <Field.Label>
        Текстове повідомлення <Field.RequiredIndicator />
      </Field.Label>
      <Textarea
        placeholder="Повідомлення"
        maxH="200px"
        autoresize
        value={value}
        onChange={(e) => setText(e.target.value)}
      />
    </Field.Root>
  );
};

export default TextareaComponent;

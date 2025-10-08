'use client';

import SearchComponent from '@/components/profiles/search';
import { toaster } from '@/components/ui-settings/toaster';
import LoaderComponent from '@/components/ui/my-loader';
import { getProfiles } from '@/services/get-profiles';
import { Profile } from '@/types/profile';
import { Avatar, Box, Checkbox, Table } from '@chakra-ui/react';
import { useCallback, useEffect, useState } from 'react';

type Props = {
  selection: Profile[];
  setSelection: (user: Profile[]) => void;
};

const ChagheProfilesTable: React.FC<Props> = ({ selection, setSelection }) => {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loding, setLoading] = useState(false);
  const [search, serSearch] = useState('');

  const GetProfiles = useCallback(async () => {
    setLoading(true);
    try {
      await getProfiles({ search }).then((res) => {
        setProfiles(res.profiles);
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Сталася невідома помилка';

      toaster.create({
        description: message,
        type: 'error',
        closable: true,
      });
    }
    setLoading(false);
  }, [search]);

  useEffect(() => {
    GetProfiles();
  }, [search, GetProfiles]);

  const indeterminate = selection.length > 0 && selection.length < profiles.length;

  const isSelected = (profile: Profile) => selection.some((sel) => sel.id === profile.id);

  const rows = profiles.map((item) => (
    <Table.Row
      key={item.id}
      data-selected={isSelected(item) ? '' : undefined}
      onClick={() => {
        setSelection(
          isSelected(item) ? selection.filter((p) => p.id !== item.id) : [...selection, item]
        );
      }}
      style={{ cursor: 'pointer' }}
    >
      <Table.Cell onClick={(e) => e.stopPropagation()}>
        <Checkbox.Root size="sm" mt="0.5" aria-label="Select row" checked={isSelected(item)}>
          <Checkbox.HiddenInput />
          <Checkbox.Control />
        </Checkbox.Root>
      </Table.Cell>

      <Table.Cell>
        <Avatar.Root shape="square" size="lg" background="transparent">
          <Avatar.Fallback name={item.name} />
          <Avatar.Image src={item.img} />
        </Avatar.Root>
      </Table.Cell>

      <Table.Cell>{item.name}</Table.Cell>
      <Table.Cell>{item.lastname}</Table.Cell>
    </Table.Row>
  ));

  return (
    <div>
      <Box>
        <SearchComponent search={search} serSearch={serSearch} />
      </Box>

      {loding ? (
        <Box marginTop="40px">
          <LoaderComponent />
        </Box>
      ) : (
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader w="6">
                <Checkbox.Root
                  size="md"
                  mt="0.5"
                  aria-label="Select all rows"
                  checked={indeterminate ? 'indeterminate' : selection.length > 0}
                  onCheckedChange={(changes) => {
                    setSelection(changes.checked ? profiles.map((item) => item) : []);
                  }}
                >
                  <Checkbox.HiddenInput />
                  <Checkbox.Control />
                </Checkbox.Root>
              </Table.ColumnHeader>
              <Table.ColumnHeader>Фото</Table.ColumnHeader>
              <Table.ColumnHeader>Імʼя</Table.ColumnHeader>
              <Table.ColumnHeader>Прізвище</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>{rows}</Table.Body>
        </Table.Root>
      )}
    </div>
  );
};

export default ChagheProfilesTable;

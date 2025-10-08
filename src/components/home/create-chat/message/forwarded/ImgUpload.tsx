'use client';

import { Button, FileUpload, Float, useFileUploadContext } from '@chakra-ui/react';
import { useEffect } from 'react';
import { LuFileImage, LuX } from 'react-icons/lu';

type Props = {
  setFile: (files: File) => void;
};

const FileUploadList: React.FC<Props> = ({ setFile }) => {
  const fileUpload = useFileUploadContext();
  const files = fileUpload.acceptedFiles;

  useEffect(() => {
    setFile(files[0]);
  }, [files, setFile]);

  if (files.length === 0) return null;

  return (
    <FileUpload.ItemGroup>
      {files.map((file) => (
        <FileUpload.Item w="auto" boxSize="20" p="2" file={file} key={file.name}>
          <FileUpload.ItemPreviewImage />
          <Float placement="top-end">
            <FileUpload.ItemDeleteTrigger boxSize="4" layerStyle="fill.solid">
              <LuX />
            </FileUpload.ItemDeleteTrigger>
          </Float>
        </FileUpload.Item>
      ))}
    </FileUpload.ItemGroup>
  );
};

const ImgComponent: React.FC<Props> = ({ setFile }) => {
  return (
    <FileUpload.Root accept="image/*" maxFiles={1} gap="6px">
      <FileUpload.Label>Завантажити фото</FileUpload.Label>
      <FileUpload.HiddenInput />
      <FileUpload.Trigger asChild>
        <Button variant="outline" size="md" width="100%">
          <LuFileImage /> Завантажи фото
        </Button>
      </FileUpload.Trigger>
      <FileUploadList setFile={setFile} />
    </FileUpload.Root>
  );
};

export default ImgComponent;

import { FileIcon } from 'lucide-react';
import loadable from '@loadable/component';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import Cell from './Cell';
import FieldIcon from '../../components/FieldIcon';

const mocks = loadable(() => import('./mocks'));

const Attachments: ColumnDef<unknown> = {
  meta: {
    kind: 'attachments',
    name: (
      <FormattedMessage
        defaultMessage="Files"
        id="uidu.data-fields.files.name"
      />
    ),
    icon: <FieldIcon icon={FileIcon} />,
    description: (
      <FormattedMessage
        defaultMessage="Attachments allow you to add images, documents, or other files which can then be viewed or downloaded."
        id="uidu.data-fields.files.description"
      />
    ),
    color: '#8093A6',
  },
  cell: Cell,
  mocks,
};

export default Attachments;

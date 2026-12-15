import { IdCardIcon } from 'lucide-react';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import FieldIcon from '../../components/FieldIcon';

const Appointment: ColumnDef<unknown> = {
  meta: {
    kind: 'appointment',
    name: (
      <FormattedMessage
        defaultMessage="Appointment"
        id="uidu.data-fields.appointment.name"
      />
    ),
    icon: <FieldIcon icon={IdCardIcon} />,
    description: (
      <FormattedMessage
        defaultMessage="Allow booking an appointment for this record, based on your of your availabilities"
        id="uidu.data-fields.appointment.description"
      />
    ),
    color: '#6495ed',
  },
};

export default Appointment;

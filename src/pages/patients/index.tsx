import React from 'react';
import PatientsList from 'features/patients/components/List';
import { Typography } from 'antd';

const PatientsPage: React.FC = () => {
  return (
    <div className="">
      <Typography.Title>Patients</Typography.Title>
      <PatientsList />
    </div>
  );
};

export default PatientsPage;

import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import JobForm from './JobForm';
import { JobContext } from '../context/JobContext';
import Typography from '@mui/material/Typography';

const AddJob = () => {
  const { addJob } = useContext(JobContext);
  const navigate = useNavigate();

  const handleSubmit = (job) => {
    addJob(job);
    navigate('/');
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Add New Job Application
      </Typography>
      <JobForm onSubmit={handleSubmit} />
    </>
  );
};

export default AddJob;
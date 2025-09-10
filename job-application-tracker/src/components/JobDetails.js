import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { JobContext } from '../context/JobContext';
import JobForm from './JobForm';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useState } from 'react';

const JobDetails = () => {
  const { id } = useParams();
  const { jobs, updateJob, deleteJob } = useContext(JobContext);
  const navigate = useNavigate();
  const job = jobs.find((j) => j.id === id);

  const [openDialog, setOpenDialog] = useState(false);

  if (!job) {
    return <Typography variant="h6">Job not found.</Typography>;
  }

  const handleUpdate = (updatedData) => {
    updateJob(id, updatedData);
    alert('Job updated!');
  };

  const handleDelete = () => {
    deleteJob(id);
    navigate('/');
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Job Details
      </Typography>
      <JobForm onSubmit={handleUpdate} initialData={job} />
      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <Button variant="outlined" color="error" onClick={() => setOpenDialog(true)}>
          Delete Job
        </Button>
        <Button variant="contained" onClick={() => navigate('/')}>
          Back to Dashboard
        </Button>
      </Stack>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this job application? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button color="error" onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default JobDetails;
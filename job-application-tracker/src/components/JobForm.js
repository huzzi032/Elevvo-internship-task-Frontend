import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

const statusOptions = ['Applied', 'Interviewing', 'Offer', 'Rejected'];

const JobForm = ({ onSubmit, initialData = {} }) => {
  const [company, setCompany] = useState(initialData.company || '');
  const [title, setTitle] = useState(initialData.title || '');
  const [status, setStatus] = useState(initialData.status || 'Applied');
  const [date, setDate] = useState(initialData.date || '');
  const [notes, setNotes] = useState(initialData.notes || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company.trim() || !title.trim() || !date) {
      alert('Please fill in company, job title, and application date.');
      return;
    }
    onSubmit({ company, title, status, date, notes });
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 600 }}
      noValidate
      autoComplete="off"
    >
      <TextField
        label="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        required
        fullWidth
      />
      <TextField
        label="Job Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        fullWidth
      />
      <TextField
        select
        label="Status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        fullWidth
      >
        {statusOptions.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Application Date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        InputLabelProps={{ shrink: true }}
        required
        fullWidth
      />
      <TextField
        label="Notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        multiline
        rows={4}
        fullWidth
      />
      <Button variant="contained" type="submit" sx={{ alignSelf: 'flex-start' }}>
        Save
      </Button>
    </Box>
  );
};

export default JobForm;
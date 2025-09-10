import React, { useContext, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { JobContext } from '../context/JobContext';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import DownloadIcon from '@mui/icons-material/Download';

const Navigation = () => {
  const { jobs, importJobs } = useContext(JobContext);
  const fileInputRef = useRef();

  const handleExport = () => {
    const dataStr = JSON.stringify(jobs, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'job-applications.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);
        if (Array.isArray(importedData)) {
          importJobs(importedData);
          alert('Import successful!');
        } else {
          alert('Invalid file format.');
        }
      } catch {
        alert('Failed to parse JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = null; // reset input
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ flexWrap: 'wrap' }}>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Job Application Tracker
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button
              color="inherit"
              component={NavLink}
              to="/"
              exact="true"
              sx={({ isActive }) => ({
                fontWeight: isActive ? 'bold' : 'normal',
                borderBottom: isActive ? '2px solid white' : 'none',
              })}
            >
              Dashboard
            </Button>
            <Button
              color="inherit"
              component={NavLink}
              to="/add"
              sx={({ isActive }) => ({
                fontWeight: isActive ? 'bold' : 'normal',
                borderBottom: isActive ? '2px solid white' : 'none',
              })}
            >
              Add Job
            </Button>
            <Button color="inherit" startIcon={<DownloadIcon />} onClick={handleExport}>
              Export
            </Button>
            <Button
              color="inherit"
              startIcon={<UploadFileIcon />}
              onClick={() => fileInputRef.current.click()}
            >
              Import
            </Button>
            <input
              type="file"
              accept="application/json"
              ref={fileInputRef}
              onChange={handleImport}
              style={{ display: 'none' }}
            />
          </Stack>
        </Toolbar>
      </AppBar>
    </>
  );
};

export default Navigation;
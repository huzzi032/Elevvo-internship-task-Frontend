import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { JobContext } from '../context/JobContext';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const statusColors = {
  Applied: 'info',
  Interviewing: 'primary',
  Offer: 'success',
  Rejected: 'error',
};

const Dashboard = () => {
  const { jobs } = useContext(JobContext);

  if (jobs.length === 0) {
    return (
      <Typography variant="h6" align="center" sx={{ mt: 4 }}>
        No job applications found. Add some!
      </Typography>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Your Job Applications
      </Typography>
      <List>
        {jobs.map(({ id, company, title, status, date }) => (
          <ListItem key={id} disablePadding divider>
            <ListItemButton component={Link} to={`/job/${id}`}>
              <ListItemText
                primary={`${company} - ${title}`}
                secondary={`Applied: ${date}`}
              />
              <Chip label={status} color={statusColors[status]} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default Dashboard;
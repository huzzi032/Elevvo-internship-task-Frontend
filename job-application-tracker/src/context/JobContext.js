import React, { createContext, useState, useEffect } from 'react';
import { loadJobsFromStorage, saveJobsToStorage } from '../utils/localStorage';
import { v4 as uuidv4 } from 'uuid';

export const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const storedJobs = loadJobsFromStorage();
    if (storedJobs) setJobs(storedJobs);
  }, []);

  useEffect(() => {
    saveJobsToStorage(jobs);
  }, [jobs]);

  const addJob = (job) => {
    setJobs((prev) => [...prev, { ...job, id: uuidv4() }]);
  };

  const updateJob = (id, updatedJob) => {
    setJobs((prev) => prev.map((job) => (job.id === id ? { ...job, ...updatedJob } : job)));
  };

  const deleteJob = (id) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  const importJobs = (importedJobs) => {
    // Validate importedJobs is an array of jobs with required fields
    if (Array.isArray(importedJobs)) {
      setJobs(importedJobs);
    }
  };

  return (
    <JobContext.Provider value={{ jobs, addJob, updateJob, deleteJob, importJobs }}>
      {children}
    </JobContext.Provider>
  );
};
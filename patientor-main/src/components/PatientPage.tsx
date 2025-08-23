import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Typography, Box, CircularProgress, Paper, Grid, Divider } from "@mui/material";
import MaleIcon from '@mui/icons-material/Male';
import FemaleIcon from '@mui/icons-material/Female';
import TransgenderIcon from '@mui/icons-material/Transgender';

import patientService from "../services/patients";
import { Patient, Gender } from "../types";

const PatientPage = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatient = async () => {
      if (!id) return;
      try {
        const data = await patientService.getOne(id);
        setPatient(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    void fetchPatient();
  }, [id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  if (!patient) {
    return (
      <Typography color="error" align="center" mt={5}>
        Patient not found
      </Typography>
    );
  }

  const genderIcon = () => {
    switch (patient.gender) {
      case Gender.Male:
        return <MaleIcon style={{ marginLeft: 8, color: '#2196f3' }} />;
      case Gender.Female:
        return <FemaleIcon style={{ marginLeft: 8, color: '#e91e63' }} />;
      default:
        return <TransgenderIcon style={{ marginLeft: 8, color: '#9c27b0' }} />;
    }
  };

  return (
    <Paper elevation={3} style={{ padding: 24, marginTop: 24 }}>
      <Box display="flex" alignItems="center" mb={2}>
        <Typography variant="h4" fontWeight="bold">
          {patient.name}
        </Typography>
        {genderIcon()}
      </Box>
      <Divider style={{ marginBottom: 16 }} />
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <Typography><strong>Date of Birth:</strong> {patient.dateOfBirth}</Typography>
          <Typography><strong>Occupation:</strong> {patient.occupation}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          {patient.ssn && <Typography><strong>SSN:</strong> {patient.ssn}</Typography>}
        </Grid>
      </Grid>
    </Paper>
  );
};

export default PatientPage;

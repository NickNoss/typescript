import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Typography, Box, CircularProgress, Paper, Grid, Divider } from "@mui/material";
import MaleIcon from '@mui/icons-material/Male';
import FemaleIcon from '@mui/icons-material/Female';
import TransgenderIcon from '@mui/icons-material/Transgender';

import patientService from "../services/patients";
import diagnosisService from "../services/diagnoses";
import { Patient, Gender, HealthCheckRating, Diagnosis } from "../types";

const PatientPage = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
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

  useEffect(() => {
    const fetchDiagnoses = async () => {
      try {
        const data = await diagnosisService.getAll();
        setDiagnoses(data);
      } catch (error) {
        console.error(error);
      }
    };
    void fetchDiagnoses();
  }, []);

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

      {patient.entries && patient.entries.length > 0 && (
        <>
          <Typography variant="h5" mt={4} mb={2}>
            Medical Entries
          </Typography>
          {patient.entries.map((entry) => (
            <Paper key={entry.id} elevation={2} style={{ padding: 16, marginBottom: 16 }}>
              <Typography><strong>Date:</strong> {entry.date}</Typography>
              <Typography><strong>Description:</strong> {entry.description}</Typography>
              
              {entry.diagnosisCodes && (
                <ul>
                  {entry.diagnosisCodes.map((code) => {
                    const diagnosis = diagnoses.find(d => d.code === code);
                    return (
                      <li key={code}>
                        {code}{diagnosis ? `: ${diagnosis.name}` : ""}
                      </li>
                    );
                  })}
                </ul>
              )}

              {entry.type === "Hospital" && (
                <Typography>
                  <strong>Discharge:</strong> {entry.discharge.date} - {entry.discharge.criteria}
                </Typography>
              )}
              {entry.type === "OccupationalHealthcare" && (
                <>
                  <Typography><strong>Employer:</strong> {entry.employerName}</Typography>
                  {entry.sickLeave && (
                    <Typography>
                      <strong>Sick Leave:</strong> {entry.sickLeave.startDate} to {entry.sickLeave.endDate}
                    </Typography>
                  )}
                </>
              )}
              {entry.type === "HealthCheck" && (
                <Typography><strong>Health Rating:</strong> {HealthCheckRating[entry.healthCheckRating]}</Typography>
              )}
            </Paper>
          ))}
        </>
      )}
    </Paper>
  );
};

export default PatientPage;

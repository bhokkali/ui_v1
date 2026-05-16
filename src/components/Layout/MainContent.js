import React from 'react'
import { makeStyles } from '@mui/styles';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';

const useStyles = makeStyles(theme => ({
  postText: {
    marginTop: 12,
    fontSize: 15,
    textAlign: 'justify',
    color: '#555',
    lineHeight: 1.8,
  },
  contentWrapper: {
    animation: 'slideInLeft 0.5s ease-out 0.2s both',
  },
  heading: {
    fontWeight: 700,
    color: '#1a237e',
  }
}));

export default function MainContent(props) {
  const classes = useStyles();
    return (
        <React.Fragment>
            <Grid item xs={12} md={8} className={classes.contentWrapper}>
              <Typography variant="h6" gutterBottom className={classes.heading}>
                From the Bhokkali
              </Typography>
              <Divider />
              <Typography>
                  <div className={classes.postText}>
                  According to the couplet 396, Water will flow from a well in the sand in proportion to the depth to which it is dug, and knowledge will flow from a man in proportion to his learning.
                  </div>
                  <div className={classes.postText}>
                  As is the case, the school has simplified all the functions needed to search for Bhokkali software. It is a computer application developed to reduce the workload of teachers, parents and students.
                  </div>
                  <div className={classes.postText}>
                  Most school needs are fulfilled and are to be fulfilled - Bhokkali
                  </div>
                  <div className={classes.postText}>  </div>
              </Typography>
            </Grid>
        </React.Fragment>
    )
}
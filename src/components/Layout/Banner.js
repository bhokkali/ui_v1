import React from 'react';
import { makeStyles } from '@mui/styles';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const useStyles = makeStyles(theme => ({
  
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    background: 'linear-gradient(135deg, rgba(26,35,126,0.85) 0%, rgba(21,101,192,0.75) 100%)',
    borderRadius: 16,
  },
  mainFeaturedPostContent: {
    position: 'relative',
    padding: theme.spacing(4),
    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(6),
      paddingRight: 0,
    },
    maxWidth: '100%',
    flexBasis: '100%',
    animation: 'slideInLeft 0.7s ease-out both',
  },
  kuralText: {
    fontStyle: 'italic',
    opacity: 0.95,
    lineHeight: 1.6,
    ['@media (max-width:320px)']: { // eslint-disable-line no-useless-computed-key
      fontSize: "11.2px"
    },
    ['@media (min-width:321px) and (max-width:420px)']: { // eslint-disable-line no-useless-computed-key
      fontSize: 12
    },
    ['@media (min-width:421px) and (max-width:560px)']: { // eslint-disable-line no-useless-computed-key
      fontSize: 13
    },
    ['@media (min-width:561px) and (max-width:660px)']: { // eslint-disable-line no-useless-computed-key
      fontSize: 15
    }
  },
  translationText: {
    animation: 'fadeInUp 0.8s ease-out 0.3s both',
    opacity: 0.9,
    fontWeight: 300,
    lineHeight: 1.7,
    maxWidth: 600,
  },
  accentBar: {
    width: 50,
    height: 4,
    borderRadius: 2,
    background: '#ff6a00',
    marginBottom: 16,
    animation: 'slideInLeft 0.5s ease-out 0.2s both',
  },
  
}));

export default function Banner(props){
    const classes = useStyles();
    return (
        <React.Fragment>
            <img
                style={{ display: 'none' }}
                src="https://source.unsplash.com/featured/?school"
                alt="background"
              />
            <div className={classes.overlay} />
            <Grid container>
              <Grid item md={8} sm={10} xs={12}>
                <div className={classes.mainFeaturedPostContent}>
                  <Box className={classes.accentBar} />
                  <Typography component="h3" variant="h5" color="inherit" gutterBottom>
                    <div className={classes.kuralText}>
                      தொட்டனைத் தூறும் மணற்கேணி மாந்தர்க்குக்<br />
                      கற்றனைத் தூறும் அறிவு.
                    </div>
                  </Typography>
                  <Typography variant="h6" color="inherit" paragraph className={classes.translationText}>
                    Water will flow from a well in the sand in proportion to the depth to which it is dug, and knowledge will flow from a man in proportion to his learning.
                  </Typography>
                </div> 
              </Grid>
            </Grid> 
        </React.Fragment>
    )
}
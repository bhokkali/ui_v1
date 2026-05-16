import React from 'react';
import { makeStyles } from '@mui/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';

const useStyles = makeStyles(theme => ({
  footer: {
    background: 'linear-gradient(135deg, #1a237e 0%, #1565c0 100%)',
    marginTop: theme.spacing(4),
    padding: theme.spacing(4, 0),
    color: '#fff',
  },
  footerInner: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  brand: {
    fontWeight: 700,
    fontSize: 18,
    letterSpacing: '0.5px',
  },
  copyright: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
  },
  link: {
    color: 'rgba(255,255,255,0.9) !important',
    textDecoration: 'none !important',
    fontWeight: 600,
    transition: 'color 0.2s ease',
    '&:hover': {
      color: '#fff !important',
    },
  },
  dividerLine: {
    width: 40,
    height: 3,
    borderRadius: 2,
    background: 'rgba(255,255,255,0.3)',
    margin: '4px 0',
  }
}));

export default function Footer() {
  const classes = useStyles();
  return (
      <footer className={classes.footer}>
          <Container maxWidth="lg">
            <Box className={classes.footerInner}>
              <Typography className={classes.brand}>
                Bhokkali
              </Typography>
              <div className={classes.dividerLine} />
              <Typography className={classes.copyright}>
                {'Copyright © '}
                <Link className={classes.link} href="https://bhokkali.com/">
                  Bhokkali
                </Link>{' '}
                {new Date().getFullYear()}. All rights reserved.
              </Typography>
            </Box>
          </Container>
      </footer>
  )
}
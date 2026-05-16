import React from 'react';
import { makeStyles } from '@mui/styles';
import { Link } from 'react-router-dom'
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import logo from '../../assets/images/logo.png'

const useStyles = makeStyles(theme => ({
    headerWrapper: {
      background: '#fff',
      borderRadius: 12,
      marginTop: 12,
      marginBottom: 8,
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      overflow: 'hidden',
      animation: 'fadeInUp 0.5s ease-out both',
    },
    toolbar: {
      padding: '8px 20px',
      minHeight: 64,
    },
    toolbarTitle: {
      flex: 1,
      textAlign: 'left',
      display: 'flex',
      alignItems: 'center',
    },
    toolbarSecondary: {
      justifyContent: 'center',
      gap: 4,
      overflowX: 'auto',
      background: 'linear-gradient(135deg, #1a237e 0%, #1565c0 100%)',
      minHeight: 42,
      padding: '0 16px',
    },
    toolbarLink: {
      padding: '6px 14px',
      flexShrink: 0,
      cursor: 'pointer',
      color: 'rgba(255,255,255,0.85)',
      textDecoration: 'none',
      fontSize: 13,
      fontWeight: 500,
      borderRadius: 6,
      transition: 'all 0.2s ease',
      letterSpacing: '0.3px',
      '&:hover': {
        color: '#fff',
        background: 'rgba(255,255,255,0.12)',
        textDecoration: 'none',
      },
    },
    schoolInfoBlock: {
      borderRadius: 10,
      background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
      padding: '6px 18px',
      color: '#fff',
      minWidth: 180,
      textAlign: 'center',
      boxShadow: '0 2px 8px rgba(21, 101, 192, 0.3)',
      marginRight: 12,
    },
    schoolInfoName: {
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: '0.3px',
    },
    schoolInfoYear: {
      fontSize: 12,
      opacity: 0.85,
      fontWeight: 500,
    },
    logoImg: {
      cursor: 'pointer',
      maxHeight: 40,
      transition: 'transform 0.2s ease',
      '&:hover': {
        transform: 'scale(1.05)',
      },
    },
    authLink: {
      color: '#1565c0',
      textDecoration: 'none',
      fontWeight: 600,
      fontSize: 14,
      padding: '6px 16px',
      borderRadius: 8,
      transition: 'all 0.2s ease',
      '&:hover': {
        background: '#e3f2fd',
        textDecoration: 'none',
      },
    },
    loginBtn: {
      borderRadius: '8px !important',
      textTransform: 'none !important',
      fontWeight: '600 !important',
      padding: '6px 24px !important',
      boxShadow: '0 2px 8px rgba(25, 118, 210, 0.3) !important',
    },
    separator: {
      color: '#ccc',
      margin: '0 4px',
      userSelect: 'none',
    },
  }));

const sections = [{
    name: 'Home',
    path: "/"
},{
    name: 'About Us',
    path: "/page/about"
},{
    name: 'Features',
    path: "/page/features"
},{
    name: 'Contact Us',
    path: "/page/contact"
},{
  name: 'Privacy',
  path: "/page/privacy"
}];

export default function Header(props) {
    const classes = useStyles();
    return (
        <div className={classes.headerWrapper}>
            <Toolbar className={classes.toolbar}>
              <Typography
                component="h2"
                variant="h5"
                color="inherit"
                align="center"
                noWrap
                className={classes.toolbarTitle}
                onClick={() => props.history.push('/')}
              >
                <img src={logo} className={classes.logoImg} alt="Bhokkali" />
              </Typography>
              
              {(props.authInfo && props.authInfo.data && props.authInfo.isAuth) ? (
                <React.Fragment>
                  {(!props.authInfo.data.isAdmin) ? (
                    <div className={classes.schoolInfoBlock}>
                      <div className={classes.schoolInfoName}>{props.authInfo.data.school_name}</div>
                      <div className={classes.schoolInfoYear}>{props.authInfo.data.academic_year}</div>
                    </div>
                  ) : (
                    <div className={classes.schoolInfoBlock}>
                      <div className={classes.schoolInfoName}>Admin Panel</div>
                    </div>
                  )}
                  
                  <Link to="/km?p=dashboard" className={classes.authLink}>
                    My Account
                  </Link>
                  <span className={classes.separator}>|</span>
                  <Link to="#" onClick={props.logoutCB} className={classes.authLink}>
                    Logout
                  </Link>
                </React.Fragment>
              ) : (
                <Link to="/login" style={{ textDecoration: 'none' }}>
                  <Button variant="contained" color="primary" className={classes.loginBtn}>
                    Login
                  </Button>
                </Link>
              )}
            </Toolbar>
            <Toolbar component="nav" variant="dense" className={classes.toolbarSecondary}>
              {sections.map((section, idx) => (
                <Link
                  key={idx}
                  to={section.path}
                  className={classes.toolbarLink}
                >
                  {section.name}
                </Link>
              ))}
            </Toolbar>
        </div>
    )
}
import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux'
import { withStyles } from '@mui/styles'
import CssBaseline from '@mui/material/CssBaseline';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Header from '../components/Layout/Header'
import Footer from '../components/Layout/Footer'
import Banner from '../components/Layout/Banner'
import FeaturePosts from '../components/Layout/FeaturePosts'
import HomeSidebar from '../components/Layout/HomeSidebar'
import MainContent from '../components/Layout/MainContent'
import { userLogout } from '../store/Auth/actionCreator'

const useStyles = (theme => ({
  mainFeaturedPost: {
    position: 'relative',
    backgroundColor: '#1a237e',
    color: '#fff',
    marginBottom: theme.spacing(4),
    backgroundImage: 'url(https://source.unsplash.com/featured/?school)',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    borderRadius: 16,
    overflow: 'hidden',
    minHeight: 280,
    boxShadow: '0 8px 32px rgba(26,35,126,0.18)',
    animation: 'fadeInUp 0.6s ease-out both',
  },
  
  mainGrid: {
    marginTop: theme.spacing(4),
    animation: 'fadeInUp 0.6s ease-out 0.3s both',
  },
  
  markdown: {
    ...theme.typography.body2,
    padding: theme.spacing(3, 0),
  },

  mainWidth: {
    width: 'auto'
  }
    
}));


export class HomeContainer extends React.Component {

  render() {
    const { classes, authInfo, userLogout } = this.props
    return (
      <React.Fragment>
        <CssBaseline />
        <Container maxWidth="lg">
          <Header 
            classes={classes} 
            authInfo={authInfo} 
            logoutCB={userLogout} 
            {...this.props}
          />
          <main className={classes.mainWidth}>
            <Paper className={classes.mainFeaturedPost}>
              <Banner classes={classes} />
            </Paper>
              <FeaturePosts classes={classes} />
            <Grid container spacing={5} className={classes.mainGrid}>
              <MainContent classes={classes} />
              <HomeSidebar classes={classes} />
            </Grid>
          </main>
        </Container>
          <Footer classes={classes} />
      </React.Fragment>
    )
  }
}

const mapDispatchToProps = dispatch =>
  bindActionCreators({
    userLogout
  }, dispatch)

  const mapStateToProps = state => {
    return ({
        authInfo: state.Auth.authInfo
    })
}

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(useStyles)(HomeContainer))
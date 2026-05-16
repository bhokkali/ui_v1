import React from 'react'
import _ from 'lodash'
import { withStyles } from '@mui/styles';
import PropTypes from 'prop-types'
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { getCurrentAcademicYear, isEmpty, getUrlParams } from '../Common/Utility/Utils'

const styles = {
    group: {
      display: 'inline',
    },
    paper: {
        padding: '40px 32px',
        borderRadius: 16,
        maxWidth: 440,
        margin: '40px auto',
        boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
        animation: 'scaleIn 0.4s ease-out both',
    },
    formControl: {
        marginBottom: 20,
    },
    selectBox: {
        width: '100%',
    },
    loginHeader: {
        textAlign: 'center',
        marginBottom: 24,
    },
    loginTitle: {
        fontSize: 24,
        fontWeight: 700,
        color: '#1a237e',
        margin: '8px 0 4px',
    },
    loginSubtitle: {
        fontSize: 14,
        color: '#888',
    },
    accentBar: {
        width: 40,
        height: 4,
        borderRadius: 2,
        background: 'linear-gradient(90deg, #1565c0, #ff6a00)',
        margin: '12px auto 0',
    }
}

export class LoginScreen extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            login_name: '',
            login_pwd: '',
            academic_year_id: ''
        }
    }

    static getDerivedStateFromProps(props, state) {
        if(props.academicYearMaster.length > 0 && state.academic_year_id === '') {
            let currentAcaYear = getCurrentAcademicYear()
            let academicObj = _.find(props.academicYearMaster, (n) => { return n.academic_year === currentAcaYear })
            if(!isEmpty(academicObj)) {
                return { 
                    academic_year_id: academicObj.id 
                }
            }
        }
        return null
    }

    handleChange = (stName) => event => {
        this.setState({ 
            [stName] : event.target.value
          })
    }


    handleSubmit = () => {
        let sendData = {
            login_name: this.state.login_name,
            login_pwd: this.state.login_pwd,
        }
        const paramResult = getUrlParams(window.location.search)
        const param = !isEmpty(paramResult) ? paramResult.c : ''
        this.props.submitLoginCB(sendData, this.state.academic_year_id, param)
    }


    render () {
        const { classes, changeModeCB , academicYearMaster} = this.props
        console.log('this.state >>> list >>> ')
        console.log(this.state)
        return (
            <Paper className={classes.paper}>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <div className={classes.loginHeader}>
                        <div className={classes.loginTitle}>School Login</div>
                        <div className={classes.loginSubtitle}>Sign in to your Bhokkali account</div>
                        <div className={classes.accentBar} />
                    </div>
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        id="login-username"
                        label="User Name"
                        placeholder="Enter your username"
                        fullWidth
                        margin="normal"
                        variant="outlined"
                        value={this.state.login_name}
                        onChange={this.handleChange('login_name')}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        id="login-password"
                        label="Password"
                        type='password'
                        placeholder="Enter your password"
                        fullWidth
                        margin="normal"
                        variant="outlined"
                        value={this.state.login_pwd}
                        onChange={this.handleChange('login_pwd')}
                    />
                </Grid>
                <Grid item xs={12}>
                    <FormControl className={classes.formControl} fullWidth>
                        <InputLabel htmlFor="academic-year">Academic Year</InputLabel>
                        <Select
                            value={this.state.academic_year_id}
                            onChange={this.handleChange('academic_year_id')}
                            className={classes.selectBox}
                        >
                        {academicYearMaster.map((opt, key) => {
                            return (<MenuItem value={opt.id} key={key}>{opt.academic_year}</MenuItem>)
                        })}
                        </Select>
                    </FormControl> 
                </Grid>
                <Grid item xs={12} style={{ marginTop: 8 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={this.handleSubmit}
                        fullWidth
                        size="large"
                        style={{ padding: '12px 0', fontSize: 16, fontWeight: 600, borderRadius: 10 }}
                    >
                        Sign In
                    </Button>
                </Grid>
            </Grid>
            </Paper>
        )
    }
}

LoginScreen.propTypes = {
    classes: PropTypes.object.isRequired,
  };

export default withStyles(styles)(LoginScreen)

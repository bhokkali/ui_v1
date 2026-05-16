import React from 'react'
import _ from 'lodash'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { Link } from 'react-router-dom'
import { withStyles } from '@mui/styles'
import PropTypes from 'prop-types'
import Grid from '@mui/material/Grid'

const styles = theme => ({
    dashboardBox: {
        minHeight: 80,
    },
    textLink: {
        color: '#fff',
        textDecoration: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        padding: '0 8px',
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: '0.2px',
    },
    dashBlock: {
        display: 'flex',
        alignItems: 'stretch',
        background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
        color: '#fff',
        margin: 5,
        borderRadius: 12,
        textDecoration: 'none',
        overflow: 'hidden',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 2px 8px rgba(21, 101, 192, 0.2)',
        '&:hover': {
            textDecoration: 'none',
            transform: 'translateY(-3px)',
            boxShadow: '0 6px 20px rgba(21, 101, 192, 0.35)',
          },
    },
    dashDesign: {
        width: 6,
        background: 'linear-gradient(180deg, #ff6a00 0%, #ff9800 100%)',
        borderRadius: '4px 0 0 4px',
        flexShrink: 0,
    },
    dashLabelBlock: {
        display: 'flex',
        alignItems: 'center',
        padding: '16px 12px',
    },
    disabledBlock: {
        background: 'linear-gradient(135deg, #78909c 0%, #546e7a 100%)',
        opacity: 0.5,
        display: 'flex',
        alignItems: 'stretch',
        color: '#fff',
        margin: 5,
        borderRadius: 12,
        textDecoration: 'none',
        overflow: 'hidden',
    },
    disabledTextLink: {
        color: '#fff',
        textDecoration: 'none',
        textAlign: 'left',
        padding: '0 8px',
        fontSize: 14,
        fontWeight: 600,
    },
  });

export class DashboardBlock extends React.Component {
    constructor(props) {
        super(props)
        
    }


    handleChange = (stName) => event => {
        this.setState({ [stName]: event.target.value })
    }

    render () {
        const { classes, icon, label, link, disabled, authInfo, subadminInfo, permissions } = this.props
        let displayButtonStatus = true
        
        if(authInfo.data.loginAs === 'SubAdmin') {
            displayButtonStatus = false
            if(permissions) { 
                const findObj = _.find(subadminInfo.permissionsDaos, (n) => {
                    //return n.permission_name === lableObj.permission
                    return permissions.indexOf(n.permission_name) !== -1 
                })
                if(findObj) {
                    displayButtonStatus = true
                }
            }
        }
        //const DBClass = disabled ? classes.dashboardBox + ' '+ classes.dashboardBoxDisabled : classes.dashboardBox
        return (
            <React.Fragment>
                {displayButtonStatus && 
                    <div className={classes.dashboardBox}>
                        {disabled ? (
                            <div className={classes.disabledBlock}>
                                <div className={classes.dashDesign}></div>
                                <div className={classes.dashLabelBlock}>
                                    {icon}
                                    <span className={classes.disabledTextLink}>{label}</span>
                                </div>
                            </div>
                        ) : (
                            <Link to={link} className={classes.dashBlock}>
                                <div className={classes.dashDesign}></div>
                                <div className={classes.dashLabelBlock}>
                                    {icon}
                                    <span className={classes.textLink}>{label}</span>
                                </div>
                            </Link>
                        )
                        }
                    </div>
                }
            </React.Fragment>
        )
    }
}

DashboardBlock.propTypes = {
    classes: PropTypes.object.isRequired,
  };

  const mapDispatchToProps = dispatch =>
  bindActionCreators({
    
  }, dispatch)

  const mapStateToProps = state => {
    return ({
        authInfo: state.Auth.authInfo,
        subadminInfo: state.Auth.subadminInfo
    })
}

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles)(DashboardBlock))

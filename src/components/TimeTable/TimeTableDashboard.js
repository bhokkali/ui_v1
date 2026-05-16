import React from 'react'
import { withStyles } from '@mui/styles'
import PropTypes from 'prop-types'
import DashboardBlock from '../Dashboard/DashboardBlock'
import Share from '@mui/icons-material/Share'

const styles = {
    root: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        height: 300,
      },
      iconStyle: {
        fontSize: 42,
        transform: 'rotate(90deg)'
      },
  };

export class TimeTableDashboard extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            position: 'D'
        }
    }


    handleChange = (stName) => event => {
        this.setState({ [stName]: event.target.value })
    }

    render () {
        const { classes } = this.props
        return (
            <div className={classes.root}>
                <DashboardBlock 
                    icon={<Share className={classes.iconStyle} />}
                    label='Grade Time Table'
                    link='/km?p=timeTable_add'
                    disabled={false}
                    permissions={['Manage Time Table']}
                />
                <DashboardBlock 
                    icon={<Share className={classes.iconStyle} />}
                    label='Teacher Time Table'
                    link='/km?p=timeTable_teacher'
                    disabled={false}
                    permissions={['Manage Time Table']}
                />
            </div>
        )
    }
}

TimeTableDashboard.propTypes = {
    classes: PropTypes.object.isRequired,
  };

export default withStyles(styles)(TimeTableDashboard)

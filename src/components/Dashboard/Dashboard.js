import React from 'react'
import { withStyles } from '@mui/styles'
import PropTypes from 'prop-types'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import DashboardBlock from './DashboardBlock'
import LocationCity from '@mui/icons-material/LocationCity'
import ViewComfy from '@mui/icons-material/ViewComfy'
import Assignment from '@mui/icons-material/Assignment'
import CalendarToday from '@mui/icons-material/CalendarToday'
import SpeakerNotes from '@mui/icons-material/SpeakerNotes'
import LocalLibrary from '@mui/icons-material/LocalLibrary'
import WC from '@mui/icons-material/Wc'
import PeopleAlt from '@mui/icons-material/PeopleAlt'
import FormatListNumbered from '@mui/icons-material/FormatListNumbered'
import HourglassEmpty from '@mui/icons-material/HourglassEmpty'
import PlaylistAddCheck from '@mui/icons-material/PlaylistAddCheck'
import AccountCircle from '@mui/icons-material/AccountCircle'
import School from '@mui/icons-material/School'
import Heading from '../Common/Heading'

const statCardColors = [
    { bg: '#e3f2fd', icon: '#1565c0', border: '#90caf9' },
    { bg: '#e8f5e9', icon: '#2e7d32', border: '#a5d6a7' },
    { bg: '#fff3e0', icon: '#e65100', border: '#ffcc80' },
    { bg: '#fce4ec', icon: '#c62828', border: '#ef9a9a' },
    { bg: '#f3e5f5', icon: '#6a1b9a', border: '#ce93d8' },
    { bg: '#e0f2f1', icon: '#00695c', border: '#80cbc4' },
    { bg: '#fff8e1', icon: '#f57f17', border: '#ffe082' },
    { bg: '#e8eaf6', icon: '#283593', border: '#9fa8da' },
];

const StatCard = ({ icon, label, count, color, link }) => (
    <Paper
        elevation={0}
        style={{
            padding: '20px 16px',
            borderRadius: 12,
            backgroundColor: color.bg,
            border: `1px solid ${color.border}`,
            cursor: link ? 'pointer' : 'default',
            transition: 'transform 0.2s, box-shadow 0.2s',
            minWidth: 160,
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
        }}
        onClick={() => { if (link) window.location.href = link; }}
    >
        <Box style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
            <Box style={{
                backgroundColor: color.icon,
                borderRadius: 8,
                padding: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
            }}>
                {React.cloneElement(icon, { style: { fontSize: 28, color: '#fff' } })}
            </Box>
            <Typography variant="body2" style={{ color: '#555', fontWeight: 500 }}>
                {label}
            </Typography>
        </Box>
        <Typography variant="h4" style={{ fontWeight: 700, color: color.icon }}>
            {count !== undefined && count !== null ? count : '-'}
        </Typography>
    </Paper>
);

const styles = {
    root: {
        display: 'flex',
        flexWrap: 'wrap'
      },
      paper: {
        margin: '10px 10px',
        padding: '16px',
        borderRadius: 14,
        border: '1px solid #e8ecf0',
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
      },
      margin10: {
        margin: 10,
      },
      selectBox: {
        width: 150,
      },
      refLink: {
          textDecoration: 'underline',
      },
      iconStyle: {
        fontSize: 42,
        transform: 'rotate(90deg)'
      },
      iconFont: {
        fontSize: 40
      },
      textLink: {
        cursor: 'pointer',
        fontSize: 15,
        color: '#1976d2',
        textDecoration: 'none',
        '&:hover': {
          textDecoration: 'underline',
        },
      },
      infoRow: {
        background: '#26598526',
        height: 30,
        padding: 5,
        borderTop: '1px solid #fff'
      },
      welcomeBanner: {
        background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
        color: '#fff',
        borderRadius: 12,
        padding: '24px 28px',
        marginBottom: 16,
      },
  };

export class Dashboard extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            position: 'D'
        }
    }

    handleChange = (stName) => event => {
        this.setState({ [stName]: event.target.value })
    }

    gotoRegister = (refUrl) => {
		//this.props.history.push(refUrl)
	}

    render () {
        const { classes, authInfo } = this.props
        return (
            <div className="animate-fadeIn">
                <Grid container>
                    {authInfo && 
                    <React.Fragment>

                    {/* Welcome Banner */}
                    <Grid item xs={12} style={{ padding: '10px' }} className="animate-fadeInUp">
                        <Paper className={classes.welcomeBanner} elevation={0}>
                            <Typography variant="h5" style={{ fontWeight: 700, marginBottom: 4 }}>
                                Welcome to Bhokkali {authInfo.isAdmin ? 'Admin' : 'School'} Dashboard
                            </Typography>
                            <Typography variant="body1" style={{ opacity: 0.9 }}>
                                {authInfo.isAdmin 
                                    ? 'Manage all schools, academic years, grades, subjects and permissions.'
                                    : `Academic Year: ${authInfo.academic_year || 'N/A'}`
                                }
                            </Typography>
                        </Paper>
                    </Grid>

                    {/* Stat Cards - School View */}
                    {!authInfo.isAdmin && (
                        <Grid item xs={12} style={{ padding: '0 10px' }} className="animate-fadeInUp">
                            <Grid container spacing={2} className="stagger-children">
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<LocalLibrary />}
                                        label="Teachers"
                                        count={authInfo.teachers_count}
                                        color={statCardColors[0]}
                                        link="/km?p=teachers"
                                    />
                                </Grid>
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<WC />}
                                        label="Students"
                                        count={authInfo.students_count}
                                        color={statCardColors[1]}
                                        link="/km?p=students"
                                    />
                                </Grid>
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<PeopleAlt />}
                                        label="Parents"
                                        count={authInfo.parents_count}
                                        color={statCardColors[2]}
                                        link="/km?p=parents"
                                    />
                                </Grid>
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<FormatListNumbered />}
                                        label="Grades"
                                        count={authInfo.grades_count}
                                        color={statCardColors[3]}
                                        link="/km?p=grades"
                                    />
                                </Grid>
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<Assignment />}
                                        label="Exams"
                                        count={authInfo.exams_count}
                                        color={statCardColors[4]}
                                        link="/km?p=exams"
                                    />
                                </Grid>
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<SpeakerNotes />}
                                        label="Circulars"
                                        count={authInfo.circulars_count}
                                        color={statCardColors[5]}
                                        link="/km?p=circulars"
                                    />
                                </Grid>
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<HourglassEmpty />}
                                        label="Periods"
                                        count={authInfo.periods_count}
                                        color={statCardColors[6]}
                                        link="/km?p=periods"
                                    />
                                </Grid>
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<CalendarToday />}
                                        label="Calendar Events"
                                        count={authInfo.calendar_count}
                                        color={statCardColors[7]}
                                        link="/km?p=calendar"
                                    />
                                </Grid>
                            </Grid>
                        </Grid>
                    )}

                    {/* Stat Cards - Admin View */}
                    {authInfo.isAdmin && (
                        <Grid item xs={12} style={{ padding: '0 10px' }} className="animate-fadeInUp">
                            <Grid container spacing={2} className="stagger-children">
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<School />}
                                        label="Total Schools"
                                        count={0}
                                        color={statCardColors[0]}
                                    />
                                </Grid>
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<School />}
                                        label="Active Schools"
                                        count={0}
                                        color={statCardColors[1]}
                                    />
                                </Grid>
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<WC />}
                                        label="Active Students"
                                        count={0}
                                        color={statCardColors[2]}
                                    />
                                </Grid>
                                <Grid item xs={6} sm={4} md={3}>
                                    <StatCard
                                        icon={<LocalLibrary />}
                                        label="Active Teachers"
                                        count={0}
                                        color={statCardColors[3]}
                                    />
                                </Grid>
                            </Grid>
                        </Grid>
                    )}

                    {/* Quick Access Blocks */}
                    <Grid item xs={12} style={{ padding: '10px' }} className="animate-fadeInUp">
                    <Paper className={classes.paper} style={{ borderRadius: 12 }}>
                        <Box style={{ marginBottom: 8 }}>
                            <Heading label='Quick Access' />
                        </Box>
                    {(!authInfo.isAdmin) ? (
                        <Grid item xs={12} className={classes.root}>
                            <DashboardBlock 
                                icon={<LocationCity className={classes.iconFont} />}
                                label='School Profile'
                                link='/km?p=profile'
                                disabled={false}
                                permissions={['School Profile']}
                            />
                            <DashboardBlock 
                                icon={<LocalLibrary className={classes.iconFont} />}
                                label='Teachers'
                                link='/km?p=teachers'
                                disabled={false}
                                permissions={['Manage Teachers']}
                            />
                            <DashboardBlock 
                                icon={<FormatListNumbered className={classes.iconFont} />}
                                label='Grades'
                                link='/km?p=grades'
                                disabled={false}
                                permissions={['Manage Grades']}
                            />
                            <DashboardBlock 
                                icon={<PeopleAlt className={classes.iconFont} />}
                                label='Parents'
                                link='/km?p=parents'
                                disabled={false}
                                permissions={['Manage Parents / Students']}
                            />
                            <DashboardBlock 
                                icon={<WC className={classes.iconFont} />}
                                label='Students'
                                link='/km?p=students'
                                disabled={false}
                                permissions={['Manage Parents / Students', 'Student Attendance', 'Student Marks', 'Student Promotion']}
                            />
                            <DashboardBlock 
                                icon={<CalendarToday className={classes.iconFont} />}
                                label='Calendar'
                                link='/km?p=calendar'
                                disabled={false}
                                permissions={['School Calendar']}
                            />
                            <DashboardBlock 
                                icon={<HourglassEmpty className={classes.iconFont} />}
                                label='Periods'
                                link='/km?p=periods'
                                disabled={false}
                                permissions={['Manage Periods']}
                            />
                            <DashboardBlock 
                                icon={<ViewComfy className={classes.iconFont} />}
                                label='Time Table'
                                link='/km?p=timeTable'
                                disabled={false}
                                permissions={['Manage Time Table']}
                            />
                            <DashboardBlock 
                                icon={<PlaylistAddCheck className={classes.iconFont} />}
                                label='Teacher Absence'
                                link='/km?p=teacherAttendance'
                                disabled={false}
                                permissions={['Teacher Absence']}
                            />
                            <DashboardBlock 
                                icon={<Assignment className={classes.iconFont} />}
                                label='Exams'
                                link='/km?p=exams'
                                disabled={false}
                                permissions={['Manage Exams']}
                            />
                            <DashboardBlock 
                                icon={<SpeakerNotes className={classes.iconFont} />}
                                label='Circulars'
                                link='/km?p=circulars'
                                disabled={false}
                                permissions={['School Circular']}
                            />
                            </Grid>
                        ) : (
                            <Grid item xs={12} className={classes.root}>
                                <DashboardBlock 
                                    icon={<AccountCircle className={classes.iconFont} />}
                                    label='Academic Years'
                                    link='/km?p=admin_academicYears'
                                    disabled={false}
                                />
                                <DashboardBlock 
                                    icon={<AccountCircle className={classes.iconFont} />}
                                    label='Schools'
                                    link='/km?p=admin_schools'
                                    disabled={false}
                                />
                                <DashboardBlock 
                                    icon={<AccountCircle className={classes.iconFont} />}
                                    label='Grades'
                                    link='/km?p=admin_grades'
                                    disabled={false}
                                />
                                <DashboardBlock 
                                    icon={<AccountCircle className={classes.iconFont} />}
                                    label='Subjects'
                                    link='/km?p=admin_subjects'
                                    disabled={false}
                                />
                                <DashboardBlock 
                                    icon={<AccountCircle className={classes.iconFont} />}
                                    label='Permissions'
                                    link='/km?p=admin_permissions'
                                    disabled={false}
                                />
                            </Grid>
                        ) }
                        </Paper>
                    </Grid>
                    </React.Fragment>
                    }
                </Grid>
            </div>
        )
    }
}

Dashboard.propTypes = {
    classes: PropTypes.object.isRequired,
  };

export default withStyles(styles)(Dashboard)

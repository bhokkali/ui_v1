import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import InfoIcon from '@mui/icons-material/Info'
import CloseIcon from '@mui/icons-material/Close'
import { green } from '@mui/material/colors'
import { amber } from '@mui/material/colors'
import IconButton from '@mui/material/IconButton'
import SnackbarContent from '@mui/material/SnackbarContent'
import WarningIcon from '@mui/icons-material/Warning'
import { withStyles } from '@mui/styles'

const variantIcon = {
  success: CheckCircleIcon,
  warning: WarningIcon,
  error: ErrorIcon,
  info: InfoIcon,
}

const styles1 = theme => ({
  success: {
    backgroundColor: green[600],
    borderRadius: '10px !important',
    boxShadow: '0 4px 16px rgba(76,175,80,0.3) !important',
  },
  error: {
    backgroundColor: theme.palette.error.dark,
    borderRadius: '10px !important',
    boxShadow: '0 4px 16px rgba(211,47,47,0.3) !important',
  },
  info: {
    backgroundColor: theme.palette.primary.dark,
    borderRadius: '10px !important',
    boxShadow: '0 4px 16px rgba(25,118,210,0.3) !important',
  },
  warning: {
    backgroundColor: amber[700],
    borderRadius: '10px !important',
    boxShadow: '0 4px 16px rgba(255,160,0,0.3) !important',
  },
  icon: {
    fontSize: 20,
  },
  iconVariant: {
    opacity: 0.9,
    marginRight: theme.spacing(1),
  },
  message: {
    display: 'flex',
    alignItems: 'center',
    fontWeight: 500,
  },
})

function GrouperSnackbarContent (props) {
  const { classes, className, message, onClose, variant, ...other } = props
  const Icon = variantIcon[variant]

  return (
    <SnackbarContent
      className={classNames(classes[variant], className)}
      aria-describedby="client-snackbar"
      message={
        <span id="client-snackbar" className={classes.message}>
          <Icon className={classNames(classes.icon, classes.iconVariant)} />
          {message}
        </span>
      }
      action={[
        <IconButton
          key="close"
          aria-label="Close"
          color="inherit"
          className={classes.close}
          onClick={onClose}
        >
          <CloseIcon className={classes.icon} />
        </IconButton>,
      ]}
      {...other}
    />
  )
}

GrouperSnackbarContent.propTypes = {
  classes: PropTypes.object.isRequired,
  className: PropTypes.string,
  message: PropTypes.node,
  onClose: PropTypes.func,
  variant: PropTypes.oneOf(['success', 'warning', 'error', 'info']).isRequired,
}

export default withStyles(styles1)(GrouperSnackbarContent)
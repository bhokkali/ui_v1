import React from 'react'
import { withStyles } from '@mui/styles'

const styles = theme => ({
   
    headText: {
        color: '#fff',
        textDecoration: 'none',
        textAlign: 'left',
        fontSize: 18,
        fontWeight: 700,
        letterSpacing: '0.3px',
    },
    dashBlock: {
        display: 'flex',
        alignItems: 'stretch',
        background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
        color: '#fff',
        borderRadius: 10,
        textDecoration: 'none',
        marginBottom: 12,
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(21, 101, 192, 0.15)',
    },
    dashDesign: {
        width: 6,
        background: 'linear-gradient(180deg, #ff6a00 0%, #ff9800 100%)',
        flexShrink: 0,
    },
    dashLabelBlock: {
        display: 'flex',
        alignItems: 'center',
        padding: "10px 14px"
    }
  });

export class Heading extends React.Component {
    
    
    render () {
        const { classes, label } = this.props
        return (
            <React.Fragment>
                <div className={classes.dashBlock}>
                    <div className={classes.dashDesign}></div>
                    <div className={classes.dashLabelBlock}>
                        <span className={classes.headText}>{label}</span>
                    </div>
                </div>
            </React.Fragment>
            
        )
    }
}


export default withStyles(styles)(Heading)

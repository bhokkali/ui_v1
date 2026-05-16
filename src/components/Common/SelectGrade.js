import React from 'react'
import { withStyles } from '@mui/styles';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';

const styles = {
    checkIconFail: {
        color: 'red',
    },
    formControl: {
        margin: 5,
        minWidth: 120,
        maxWidth: 300,
    }
}
export function SelectGrade(props) {
    const { classes, title, value, onChangeCB, onChangeParam, schoolGradesList, errorDisplayStatus, errorText } = props 
    return (
        <React.Fragment>
            <FormControl className={classes.formControl}>
            <InputLabel shrink htmlFor="select-multiple-native">
                {title}
            </InputLabel>
            <Select
                native
                value={value}
                onChange={onChangeCB(onChangeParam)}
                inputProps={{
                id: 'select-multiple-native',
                }}
            >
                <option value="">{title}</option>
                {schoolGradesList.map((opt,key) => {
                let dispGradeName = opt.grade_name
                dispGradeName += opt.section_name ? " - "+opt.section_name : ''
                return (
                    <option key={key} value={opt.id}>
                    {dispGradeName} 
                    </option>
                    )
                }
                )}
            </Select>
            </FormControl>
            {errorDisplayStatus && 
                <FormHelperText className={classes.checkIconFail}>{errorText}</FormHelperText>
            }
        </React.Fragment>
    )
}

export default withStyles(styles)(SelectGrade)
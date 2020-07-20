import React, { ReactNode } from 'react';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';

const TextInputSelect = (props) => {
    return (
        <FormControl fullWidth>
            <InputLabel>{props.label}</InputLabel>
            <Select name={props.name} onChange={props.onChange} onBlur={props.onBlur} value={props.value}>
                {props.items.map((item) => (
                    <MenuItem key={item.value} value={item.value}>
                        {item.label}
                    </MenuItem>
                ))}
            </Select>
            <FormHelperText>{props.errorString}</FormHelperText>
        </FormControl>
    );
};

export default TextInputSelect;

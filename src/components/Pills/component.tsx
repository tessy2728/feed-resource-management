import React, { useRef } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Chip from '@material-ui/core/Chip';
import Paper from '@material-ui/core/Paper';
import { ChipWrapper } from './style';

const useStyles = makeStyles((theme) => ({
    root: {
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        listStyle: 'none',
        padding: theme.spacing(0.5),
        margin: 0,
        boxShadow: 'none',
    },
    chip: {
        margin: theme.spacing(0.5),
    },
}));

const ChipsArray = (props) => {
    const classes = useStyles();
    const selected = useRef('');

    return (
        <Paper component="ul" className={classes.root}>
            {props.dataList.map((data, index) => {
                return (
                    <li key={data.id}>
                        <ChipWrapper
                            select={
                                props.selectedType && !selected.current
                                    ? props.selectedType === data.label
                                    : selected.current === data.id
                            }
                        >
                            <Chip
                                icon={data.icon}
                                size={props.size}
                                label={data.label}
                                clickable
                                variant={props.variant}
                                color={props.color}
                                // onDelete={props.handleDelete(data)}
                                onClick={() => {
                                    selected.current = data.id;
                                    props.handleClick(data);
                                }}
                                disabled={props.disabled}
                                className={classes.chip}
                            />
                        </ChipWrapper>
                    </li>
                );
            })}
        </Paper>
    );
};

export default ChipsArray;

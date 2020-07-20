import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Chip from '@material-ui/core/Chip';
import Paper from '@material-ui/core/Paper';
import TagFacesIcon from '@material-ui/icons/TagFaces';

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

    return (
        <Paper component="ul" className={classes.root}>
            {props.dataList.map((data, index) => {
                return (
                    <li key={data.id}>
                        <Chip
                            icon={data.icon}
                            size={props.size}
                            label={data.label}
                            clickable
                            variant={props.variant}
                            color={props.color}
                            // onDelete={props.handleDelete(data)}
                            onClick={() => props.handleClick(data)}
                            className={classes.chip}
                        />
                    </li>
                );
            })}
        </Paper>
    );
};

export default ChipsArray;

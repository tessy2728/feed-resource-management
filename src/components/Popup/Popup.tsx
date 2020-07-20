import React, { useState, useEffect } from 'react';
import { createStyles, Theme, withStyles, WithStyles, makeStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import Typography from '@material-ui/core/Typography';
import AddProject from '../../pages/Projects/Add-Projects/component';

const styles = (theme: Theme) =>
    createStyles({
        root: {
            margin: 0,
            padding: theme.spacing(2),
            backgroundColor: '#192D3E',
            color: '#fff',
        },
        closeButton: {
            position: 'absolute',
            right: theme.spacing(1),
            top: theme.spacing(1),
            color: theme.palette.grey[500],
        },
        title: {
            fontWeight: 500,
        },
    });

export interface DialogTitleProps extends WithStyles<typeof styles> {
    id: string;
    children: React.ReactNode;
    onClose: () => void;
}

const DialogTitle = withStyles(styles)((props: DialogTitleProps) => {
    const { children, classes, onClose, ...other } = props;
    return (
        <MuiDialogTitle disableTypography className={classes.root} {...other}>
            <Typography className={classes.title}>{children}</Typography>
            {onClose ? (
                <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            ) : null}
        </MuiDialogTitle>
    );
});

const DialogContent = withStyles((theme: Theme) => ({
    root: {
        padding: theme.spacing(2),
    },
}))(MuiDialogContent);

const DialogActions = withStyles((theme: Theme) => ({
    root: {
        margin: 0,
        padding: theme.spacing(1),
    },
}))(MuiDialogActions);

interface PopupProps {
    state: boolean;
    toggleDialogBox: Function;
    showSave?: boolean;
    handleSubmit: Function;
    width?: any;
    heading: string;
    children: any;
    btnText?: string;
    view?: boolean;
    showHeading?: boolean;
}

const CustomizedDialogs = (props: PopupProps) => {
    const [open, setOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        // props.toggleDialogBox(false);
        // setOpen(false);
        setSubmitted(true);
        props.handleSubmit();
    };
    const handleClose = () => {
        setOpen(false);
        props.toggleDialogBox(false);
    };
    const handleClickOutside = () => {
        if (!props.showSave) {
            handleClose();
        }
    };
    useEffect(() => {
        setOpen(props.state);
    }, [props.state]);

    return (
        <div>
            <Dialog
                aria-labelledby="customized-dialog-title"
                open={open}
                fullWidth={true}
                onClose={handleClickOutside}
                maxWidth={props.width ? props.width : 'md'}
            >
                {props.showSave || props.showHeading ? (
                    <DialogTitle id="customized-dialog-title" onClose={() => props.toggleDialogBox(false)}>
                        {props.heading}
                    </DialogTitle>
                ) : null}
                <DialogContent dividers={props.showSave ?? false}>
                    {/* {React.cloneElement(props.children, { submitted: submitted })} */}
                    {props.children}
                </DialogContent>
                <DialogActions className="pb-2">
                    {props.showSave ? (
                        <React.Fragment>
                            <Button type="button" onClick={handleClose}>
                                Cancel
                            </Button>
                            {!props.view ? (
                                <Button type="button" onClick={handleSubmit} className="primaryButton">
                                    {props.btnText}
                                </Button>
                            ) : null}
                        </React.Fragment>
                    ) : null}
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default CustomizedDialogs;

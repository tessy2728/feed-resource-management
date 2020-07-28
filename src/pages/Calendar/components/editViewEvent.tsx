import React, { useEffect, useState } from 'react';
import moment from 'moment';
import Chip from '@material-ui/core/Chip';
import { useDispatch, useSelector } from 'react-redux';
import MUIList from '@material-ui/core/List';
import ExpansionPanel from '@material-ui/core/ExpansionPanel';
import ExpansionPanelSummary from '@material-ui/core/ExpansionPanelSummary';
import ExpansionPanelDetails from '@material-ui/core/ExpansionPanelDetails';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import GroupAddOutlinedIcon from '@material-ui/icons/GroupAddOutlined';
import PermContactCalendarOutlinedIcon from '@material-ui/icons/PermContactCalendarOutlined';
import DeleteIcon from '@material-ui/icons/Delete';
import EditIcon from '@material-ui/icons/Edit';
import SubjectIcon from '@material-ui/icons/Subject';
import TodayIcon from '@material-ui/icons/Today';
import MUIListItem from '@material-ui/core/ListItem';

import { getEventDetails } from '../../../slices/calendarSlice';
import Dialog from '../../../components/Popup/Popup';
import { ViewEventWrapper, FieldWrapper } from '../CalendarStyle';
import { DefaultStore } from '../../../core/model/store.model';
import { formatDate } from '../../../core/utils/calendarHelper';
import { editCalendarEvent, deleteCalendarEvent } from '../../../slices/calendarSlice';
import { CreateEventForm } from './createEventForm';

const EditViewEvent = (props) => {
    const [isEdit, setIsEdit] = useState(false);
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch();
    const eventDetails = useSelector((state: DefaultStore) => state.calendar.selectedEvent);
    useEffect(() => {
        dispatch(getEventDetails(props.event.id));
    }, []);
    const togglePopup = (value) => {
        setOpen(value);
    };
    const handleSubmit = (values) => {
        console.log(values);
        const data = {
            ...values,
            groups: values.groups.map((value) => value.id),
            invitees: values.invitees.map((value) => value.id),
            takenBy: values.takenBy.id,
            endTime: formatDate(values.endTime),
            startTime: formatDate(values.startTime),
        };
        dispatch(editCalendarEvent(data, eventDetails.id));
        props.handleClose();
    };
    const handleDelete = () => {
        togglePopup(true);
    };
    const submit = () => {
        dispatch(deleteCalendarEvent(eventDetails.id));
        props.handleClose();
    };
    return (
        <React.Fragment>
            {!isEdit && (
                <ViewEventWrapper>
                    <div className="icon-panel">
                        <EditIcon className="action-icon" onClick={() => setIsEdit(true)} />
                        <DeleteIcon className="action-icon" onClick={() => handleDelete()} />
                    </div>
                    <div style={{ marginLeft: '36px' }}>
                        <span title={props.event.title} className="title">
                            {props.event.title}
                        </span>
                        <span>
                            <Chip size="small" variant="outlined" label={props.event.type} className="chip" />
                        </span>
                    </div>
                    <div style={{ marginLeft: '38px' }}>
                        {moment(props.event.startTime).format('dddd, MMM DD . hh:mm a')}&nbsp;-&nbsp;
                        {moment(props.event.endTime).format('hh:mm a')}
                    </div>
                    <FieldWrapper>
                        <GroupAddOutlinedIcon className="participant-icon" />
                        <ExpansionPanel className="list">
                            <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>Participants</ExpansionPanelSummary>
                            <ExpansionPanelDetails>
                                <MUIList>
                                    {eventDetails?.user?.map((item) => (
                                        <MUIListItem>
                                            <Chip
                                                size="small"
                                                variant="outlined"
                                                label={item.user.fullName}
                                                className="chip"
                                            />
                                        </MUIListItem>
                                    ))}
                                </MUIList>
                            </ExpansionPanelDetails>
                        </ExpansionPanel>
                    </FieldWrapper>
                    {props.event?.details && (
                        <FieldWrapper>
                            <SubjectIcon className="icon" />
                            <div>{props.event.details}</div>
                        </FieldWrapper>
                    )}
                    {eventDetails.takenBy && (
                        <FieldWrapper>
                            <PermContactCalendarOutlinedIcon className="icon" />
                            <div>{eventDetails.takenBy?.fullName}</div>
                        </FieldWrapper>
                    )}
                    <FieldWrapper>
                        <TodayIcon className="icon" />
                        <div>{eventDetails.createdBy?.fullName}</div>
                    </FieldWrapper>
                </ViewEventWrapper>
            )}
            {isEdit && (
                <CreateEventForm
                    handleSubmit={handleSubmit}
                    startDate=""
                    handleClose={props.handleClose}
                    event={eventDetails}
                />
            )}
            {
                <Dialog
                    state={open}
                    toggleDialogBox={togglePopup}
                    heading="Delete Confirmation"
                    showSave
                    btnText="Delete"
                    handleSubmit={submit}
                    width="xs"
                >
                    Do you want to delete the event?
                </Dialog>
            }
        </React.Fragment>
    );
};

export default EditViewEvent;

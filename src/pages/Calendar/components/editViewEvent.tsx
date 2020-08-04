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
import GroupWorkOutlinedIcon from '@material-ui/icons/GroupWorkOutlined';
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
import { Roles } from '../../../components/PrivateRoutes/roles';

const EditViewEvent = (props) => {
    const [isEdit, setIsEdit] = useState(false);
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch();
    const eventDetails = useSelector((state: DefaultStore) => state.calendar.selectedEvent);
    const loginUser = useSelector((state: DefaultStore) => state.user.name);
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');
    useEffect(() => {
        dispatch(getEventDetails(props.event.id));
    }, []);
    const togglePopup = (value) => {
        setOpen(value);
    };
    const handleSubmit = (values) => {
        values.groups.map((value) => {});
        const data = {
            ...values,
            groups: values.groups.map((value) => (typeof value === 'string' ? value : value.id)),
            invitees: values.invitees.map((value) => (typeof value === 'string' ? value : value.user.id)),
            takenBy: typeof values.takenBy === 'object' ? values.takenBy.id : values.takenBy,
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
                    {(eventDetails.createdBy?.fullName === loginUser || Roles.Admin === profileData.role) && (
                        <div className="icon-panel">
                            {(new Date(props.event.startTime) >= new Date() ||
                                new Date(props.event.endTime) >= new Date()) && (
                                <EditIcon className="action-icon" onClick={() => setIsEdit(true)} />
                            )}
                            <DeleteIcon className="action-icon" onClick={() => handleDelete()} />
                        </div>
                    )}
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
                    {props.event?.group && (
                        <FieldWrapper>
                            <GroupWorkOutlinedIcon className="icon" />
                            {props.event.group.map((item) => (
                                <div className="group-item" style={{ marginTop: '4px' }}>
                                    {item.tag}
                                </div>
                            ))}
                        </FieldWrapper>
                    )}
                    <FieldWrapper>
                        <GroupAddOutlinedIcon className="participant-icon" />
                        <ExpansionPanel className="list">
                            <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>Participants</ExpansionPanelSummary>
                            <ExpansionPanelDetails>
                                <MUIList className="participants-ul">
                                    {eventDetails?.user?.map((item) => (
                                        <MUIListItem className="participants-li">
                                            <Chip size="small" variant="outlined" label={item.user?.fullName} />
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
                            <div style={{ marginTop: '2px' }}>{eventDetails.takenBy?.fullName}</div>
                        </FieldWrapper>
                    )}
                    <FieldWrapper>
                        <TodayIcon className="icon" />
                        <div style={{ marginTop: '3px' }}>{eventDetails.createdBy?.fullName}</div>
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

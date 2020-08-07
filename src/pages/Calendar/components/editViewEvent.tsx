import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DeleteIcon from '@material-ui/icons/Delete';
import EditIcon from '@material-ui/icons/Edit';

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
    const [event, setEvent] = useState({});
    const loginUser = useSelector((state: DefaultStore) => state.user.name);
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');
    useEffect(() => {
        dispatch(getEventDetails(props.event.id));
    }, []);
    useEffect(() => {
        setEvent(eventDetails);
    }, [JSON.stringify(eventDetails)]);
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
            {!isEdit && (eventDetails.createdBy?.fullName === loginUser || Roles.Admin === profileData.role) && (
                <ViewEventWrapper>
                    <div className="icon-panel">
                        {(new Date(props.event.startTime) >= new Date() ||
                            new Date(props.event.endTime) >= new Date()) && (
                            <EditIcon className="action-icon" onClick={() => setIsEdit(true)} />
                        )}
                        <DeleteIcon className="action-icon" onClick={() => handleDelete()} />
                    </div>
                </ViewEventWrapper>
            )}
            {event !== {} ? (
                <CreateEventForm
                    handleSubmit={handleSubmit}
                    startDate=""
                    isViewEvent={!isEdit}
                    handleClose={props.handleClose}
                    event={event}
                />
            ) : (
                ''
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

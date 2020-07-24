import React, { useState, useRef, useEffect } from 'react';
import { render } from 'react-dom';
import { useDispatch, useSelector } from 'react-redux';
import { withFormik, FormikProps } from 'formik';
import * as Yup from 'yup';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import moment from 'moment';

import { DefaultStore } from '../../core/model/store.model';
import Dialog from '../../components/Popup/Popup';
import FormikField from '../../components/FormikField/component';
import { CreateEventForm } from './components/createEventForm';
import component from '../../components/LoaderSpinner/component';
import { setCalendarEvent, getCalendarEventList, getSkillset } from '../../slices/calendarSlice';

const localizer = momentLocalizer(moment);

const Event = ({ event }) => {
    const [open, setOpen] = useState(false);
    const [btnText, setBtnText]: any = useState('Save');
    let popoverClickRootClose = (
        <React.Fragment>
            Check this info.
            <strong>{event.title}</strong>
        </React.Fragment>
    );
    const togglePopup = (value) => {
        setOpen(value);
    };
    const submit = () => {};
    return (
        <div>
            <div>
                <div onClick={() => togglePopup(true)}>{event.title}</div>
            </div>
            <Dialog
                state={open}
                toggleDialogBox={togglePopup}
                btnText={btnText}
                showSave={true}
                handleSubmit={submit}
                heading="Event"
                width="sm"
            >
                {popoverClickRootClose}
            </Dialog>
        </div>
    );
};
const CalendarView = () => {
    let popoverClickRoot = useRef();
    const [open, setOpen] = useState(false);
    const [startDate, setStartDate] = useState('');
    const events = useSelector((state: DefaultStore) => state.calendar.events);
    const togglePopup = (value) => {
        setOpen(value);
    };
    const dispatch = useDispatch();
    const submit = () => {};
    const onSlotChange = (slotInfo) => {
        let startDate = moment(slotInfo.start.toLocaleString()).format('MM/DD/YYYY');
        if (new Date(startDate) >= new Date()) {
            startDate = moment(`${startDate} ${moment().format('hh:mm:ss a')}`).format('MM/DD/YYYY hh:mm:ss a');
            setStartDate(startDate);
            togglePopup(true);
        }
    };
    const handleNavigate = (date, view) => {};
    const handleRange = (date, view) => {};
    const handleSubmit = (values) => {
        const data = {
            ...values,
            endTime: moment(values.endTime).format('MM/DD/YYYY hh:mm:ss a'),
            startTime: moment(values.startTime).format('MM/DD/YYYY hh:mm:ss a'),
        };
        dispatch(setCalendarEvent(data));
        togglePopup(false);
    };
    useEffect(() => {
        dispatch(
            getCalendarEventList({
                type: 'month',
                startTime: moment().startOf('month').format('YYYY-MM-DD'),
                endTime: moment().endOf('month').format('YYYY-MM-DD'),
            }),
        );
        dispatch(getSkillset());
    }, []);
    return (
        <div style={{ height: '500pt' }}>
            <Calendar
                selectable
                // onSelectEvent={onEventClick}
                onSelectSlot={onSlotChange}
                events={events}
                startAccessor="start"
                endAccessor="end"
                defaultDate={moment().toDate()}
                localizer={localizer}
                onNavigate={(date, view) => handleNavigate(date, view)}
                onRangeChange={(date, view) => handleRange(date, view)}
                components={{
                    event: Event,
                }}
            />
            <Dialog
                state={open}
                toggleDialogBox={togglePopup}
                showHeading={true}
                handleSubmit={submit}
                heading="Event"
                width="sm"
            >
                <CreateEventForm
                    handleSubmit={handleSubmit}
                    startDate={startDate}
                    handleClose={() => togglePopup(false)}
                />
            </Dialog>
        </div>
    );
};

export default CalendarView;

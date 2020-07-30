import React, { useState, useRef, useEffect } from 'react';
import { render } from 'react-dom';
import { useDispatch, useSelector } from 'react-redux';
import { withFormik, FormikProps } from 'formik';
import * as Yup from 'yup';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import Chip from '@material-ui/core/Chip';
import moment from 'moment';

import { DefaultStore } from '../../core/model/store.model';
import Dialog from '../../components/Popup/Popup';
import FormikField from '../../components/FormikField/component';
import { CreateEventForm } from './components/createEventForm';
import component from '../../components/LoaderSpinner/component';
import { CustomToolbar } from './components/customToolbar';
import CustomAgenda from './components/customAgenda';
import { CalendarWrapper, ViewEventWrapper } from './CalendarStyle';
import EditViewEvent from './components/editViewEvent';
import { formatDate } from '../../core/utils/calendarHelper';
import { colours } from '../../core/utils/tagColors';
import { setCalendarEvent, getCalendarEventList, getSkillset } from '../../slices/calendarSlice';

const localizer = momentLocalizer(moment);

const Event = ({ event }) => {
    const [open, setOpen] = useState(false);
    const [btnText, setBtnText]: any = useState('Save');
    const togglePopup = (value) => {
        setOpen(value);
    };
    const submit = () => {};
    return (
        <div>
            <div>
                <div onClick={() => togglePopup(true)}>{event.title}</div>
            </div>
            {/* <Dialog
                state={open}
                toggleDialogBox={togglePopup}
                btnText={btnText}
                showHeading={true}
                handleSubmit={submit}
                heading="Event"
                width="xs"
            >
                <EditViewEvent event={event} handleClose={() => togglePopup(false)} />
            </Dialog> */}
        </div>
    );
};
const CalendarView = () => {
    let popoverClickRoot = useRef();
    const [open, setOpen] = useState(false);
    const [startDate, setStartDate] = useState('');
    const events = useSelector((state: DefaultStore) => state.calendar.events);
    const [viewState, setViewState] = useState('week');
    const [openCreateEvent, setOpenCreateEvent] = useState(false);
    const [openEditViewEvent, setOpenEditViewEvent] = useState(false);
    const eventSelected = useRef({});
    const togglePopup = (value) => {
        setOpen(value);
    };
    const dispatch = useDispatch();
    const submit = () => {};
    const onSlotChange = (slotInfo) => {
        let startDate = moment(slotInfo.start.toLocaleString()).format('MM/DD/YYYY');
        if (new Date(moment(startDate).format('MM/DD/YYYY')) >= new Date()) {
            startDate = moment(`${startDate} ${moment().format('hh:mm:ss a')}`).format('MM/DD/YYYY hh:mm:ss a');
            setStartDate(startDate);
            setOpenCreateEvent(true);
            setOpenEditViewEvent(false);
            togglePopup(true);
        }
    };
    const handleNavigate = (date, view) => {
        console.log(date, view);
    };
    const handleRange = (date, view) => {
        const selectedView = view ?? 'month';
        if (selectedView !== 'agenda') {
            setViewState(selectedView);
        }
        const time = getStartAndEndTime(date, selectedView !== 'agenda' ? selectedView : viewState);
        dispatch(
            getCalendarEventList({
                type: selectedView,
                ...time,
            }),
        );
    };
    const getStartAndEndTime = (date, view) => {
        switch (view) {
            case 'week':
                return {
                    startTime: formatDate(date[0]),
                    endTime: formatDate(date[date.length - 1]),
                };
            case 'day':
                return {
                    startTime: formatDate(date[0]),
                    endTime: moment(date[0]).endOf('day').format('MM/DD/YYYY hh:mm:ss a'),
                };
            default:
                return {
                    startTime: formatDate(date.start),
                    endTime: formatDate(date.end),
                };
        }
    };
    const handleSubmit = (values) => {
        const data = {
            ...values,
            endTime: formatDate(values.endTime),
            startTime: formatDate(values.startTime),
        };
        dispatch(setCalendarEvent(data));
        handleClose();
    };
    const eventStyleGetter = (event, start, end, isSelected) => {
        var style = {
            backgroundColor: colours[event.groups ?? '#3174ad'],
            borderRadius: '0px',
            opacity: 0.8,
            color: 'white',
            border: '0px',
            display: 'block',
        };
        return {
            style: style,
        };
    };
    const handleSelectEvent = (event) => {
        setOpenEditViewEvent(true);
        setOpenCreateEvent(false);
        eventSelected.current = event;
        togglePopup(true);
    };
    const handleClose = () => {
        togglePopup(false);
        setOpenEditViewEvent(false);
        setOpenCreateEvent(false);
    };
    useEffect(() => {
        dispatch(
            getCalendarEventList({
                type: 'month',
                startTime: moment().startOf('month').format('MM/DD/YYYY hh:mm:ss a'),
                endTime: moment().endOf('month').format('MM/DD/YYYY hh:mm:ss a'),
            }),
        );
        dispatch(getSkillset());
    }, []);
    return (
        <CalendarWrapper>
            <Calendar
                selectable
                onSelectSlot={onSlotChange}
                events={events}
                startAccessor="startTime"
                endAccessor="endTime"
                defaultDate={moment().toDate()}
                localizer={localizer}
                onNavigate={(date, view) => handleNavigate(date, view)}
                onRangeChange={(date, view) => handleRange(date, view)}
                eventPropGetter={eventStyleGetter}
                onSelectEvent={handleSelectEvent}
                views={{
                    month: true,
                    week: true,
                    day: true,
                    // agenda: true,
                    agenda: CustomAgenda,
                }}
                components={{
                    event: Event,
                    toolbar: CustomToolbar,
                    // agenda: CustomAgenda,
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
                {openCreateEvent && !openEditViewEvent && (
                    <CreateEventForm handleSubmit={handleSubmit} startDate={startDate} handleClose={handleClose} />
                )}
                {!openCreateEvent && openEditViewEvent && (
                    <EditViewEvent event={eventSelected.current} handleClose={handleClose} />
                )}
            </Dialog>
        </CalendarWrapper>
    );
};

export default CalendarView;

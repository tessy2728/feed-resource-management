import React, { useState, useRef, useEffect, Children } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import moment from 'moment';

import { DefaultStore } from '../../core/model/store.model';
import Dialog from '../../components/Popup/Popup';
import { CreateEventForm } from './components/createEventForm';
import component from '../../components/LoaderSpinner/component';
import { CustomToolbar } from './components/customToolbar';
import CustomAgenda from './components/customAgenda';
import { CalendarWrapper, ViewEventWrapper } from './CalendarStyle';
import EditViewEvent from './components/editViewEvent';
import { formatDateTime, formatDate } from '../../core/utils/calendarHelper';
import { colours, CALENDAR_COLOURS } from '../../core/config/tagColors';
import { setCalendarEvent, getCalendarEventList, getSkillset, resetSelectedEvent } from '../../slices/calendarSlice';

const localizer = momentLocalizer(moment);

const Event = ({ event }) => {
    return <div>{event?.title}</div>;
};
const CURRENT_DATE = moment().toDate();
const ColoredDateCellWrapper = ({ children, value }) =>
    React.cloneElement(Children.only(children), {
        style: {
            ...children.style,
            cursor: value > +CURRENT_DATE ? 'pointer' : 'auto',
        },
    });
const CalendarView = () => {
    let popoverClickRoot = useRef();
    const [open, setOpen] = useState(false);
    const [startDate, setStartDate] = useState('');
    const events = useSelector((state: DefaultStore) => state.calendar.events);
    const previousView = useSelector((state: DefaultStore) => state.calendar.selectedView);
    const [viewState, setViewState] = useState('month');
    const [openCreateEvent, setOpenCreateEvent] = useState(false);
    const [openEditViewEvent, setOpenEditViewEvent] = useState(false);
    const isAgendaView = useRef(false);
    const eventSelected = useRef({});
    const togglePopup = (value) => {
        setOpen(value);
        if (!value) {
            dispatch(resetSelectedEvent());
        }
    };
    const dispatch = useDispatch();
    const submit = () => {};
    const onSlotChange = (slotInfo) => {
        let startDate = moment(slotInfo.start).format('MM/DD/YYYY');
        if (new Date(startDate).setHours(0, 0, 0, 0) >= new Date().setHours(0, 0, 0, 0)) {
            startDate = formatDateTime(`${startDate} ${moment().format('hh:mm:ss a')}`);
            setStartDate(startDate);
            setOpenCreateEvent(true);
            setOpenEditViewEvent(false);
            togglePopup(true);
        }
    };
    const handleNavigate = (date, view) => {
        if (view === 'agenda') {
            dispatch(
                getCalendarEventList({
                    type: previousView,
                    startTime: formatDateTime(date.start),
                    endTime: formatDateTime(date.end),
                }),
            );
            isAgendaView.current = true;
        }
    };
    const handleRange = (date, view) => {
        const selectedView = view ?? getView(date);
        if (selectedView !== 'agenda') {
            setViewState(selectedView);
            isAgendaView.current = false;
        }
        const time = getStartAndEndTime(date, selectedView !== 'agenda' ? selectedView : viewState);
        if (!isAgendaView.current) {
            dispatch(
                getCalendarEventList({
                    type: selectedView,
                    ...time,
                }),
            );
        }

        if (selectedView === 'agenda') {
            isAgendaView.current = true;
        }
    };
    const getView = (date) => {
        switch (date.length) {
            case 7:
                return 'week';
            case 1:
                return 'day';
            default:
                return 'month';
        }
    };
    const getStartAndEndTime = (date, view) => {
        switch (view) {
            case 'week':
                return {
                    startTime: formatDateTime(date[0]),
                    endTime: moment(date[date.length - 1])
                        .endOf('day')
                        .format('MM/DD/YYYY hh:mm:ss a'),
                };
            case 'day':
                return {
                    startTime: formatDateTime(date[0]),
                    endTime: moment(date[0]).endOf('day').format('MM/DD/YYYY hh:mm:ss a'),
                };
            default:
                return {
                    startTime: formatDateTime(date.start),
                    endTime: formatDateTime(date.end),
                };
        }
    };
    const handleSubmit = (values) => {
        const data = {
            ...values,
            takenBy: values.takenBy !== '' ? values.takenBy : null,
            endTime: formatDateTime(values.endTime),
            startTime: formatDateTime(values.startTime),
        };
        dispatch(setCalendarEvent(data));
        handleClose();
    };
    const eventStyleGetter = (event, start, end, isSelected) => {
        const style = {
            backgroundColor: colours[event.group[0]?.tag ?? CALENDAR_COLOURS.eventBlue],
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
    const slotStyleGetter = (date: Date) => {
        const style = {
            cursor: 'pointer',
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
        const temp = document.getElementById('month-btn');
        if (temp) {
            temp.click();
        }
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
                slotPropGetter={slotStyleGetter}
                onSelectEvent={handleSelectEvent}
                longPressThreshold={10}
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
                    dateCellWrapper: ColoredDateCellWrapper,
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

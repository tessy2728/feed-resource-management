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
import { CalendarWrapper, ViewEventWrapper } from './CalendarStyle';
import EditViewEvent from './components/editViewEvent';
import { setCalendarEvent, getCalendarEventList, getSkillset } from '../../slices/calendarSlice';

const localizer = momentLocalizer(moment);

const Event = ({ event }) => {
    const [open, setOpen] = useState(false);
    const [btnText, setBtnText]: any = useState('Save');
    let popoverClickRootClose = (
        <ViewEventWrapper>
            <div>
                <span title={event.title} className="title">
                    {event.title}
                </span>
                <span>
                    <Chip size="small" variant="outlined" label={event.type} className="chip" />
                </span>
            </div>
            <div>
                {moment(event.startTime).format('dddd, MMM DD . hh:mm a')}&nbsp;-&nbsp;
                {moment(event.endTime).format('hh:mm a')}
            </div>
        </ViewEventWrapper>
    );
    const togglePopup = (value) => {
        setOpen(value);
    };
    const submit = () => {};
    console.log(event);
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
                <EditViewEvent event={event} />
            </Dialog>
        </div>
    );
};
const CalendarView = () => {
    let popoverClickRoot = useRef();
    const [open, setOpen] = useState(false);
    const [startDate, setStartDate] = useState('');
    const events = useSelector((state: DefaultStore) => state.calendar.events);
    const [viewState, setViewState] = useState('');
    const togglePopup = (value) => {
        setOpen(value);
    };
    const dispatch = useDispatch();
    const submit = () => {};
    const onSlotChange = (slotInfo) => {
        var startDate = moment(slotInfo.start.toLocaleString()).format('MM/DD/YYYY hh:mm:ss a');
        setStartDate(startDate);
        togglePopup(true);
    };
    const handleNavigate = (date, view) => {
        console.log(date, view);
    };
    const handleRange = (date, view) => {
        console.log(date, view);
        const selectedView = view ?? 'month';
        dispatch(
            getCalendarEventList({
                type: selectedView,
                startTime: moment(date.start).format('MM/DD/YYYY hh:mm:ss a'),
                endTime: moment(date.end).format('MM/DD/YYYY hh:mm:ss a'),
            }),
        );
    };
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
    const getCustomToolbar = (toolbar) => {
        const toolbarDate = toolbar.date;
        const goToDayView = () => {
            toolbar.onView('day');
            setViewState('day');
        };
        const goToWeekView = () => {
            toolbar.onView('week');
            setViewState('week');
        };
        const goToMonthView = () => {
            toolbar.onView('month');
            setViewState('month');
        };
        const goToBack = () => {
            let view = viewState;
            let mDate = toolbar.date;
            let newDate;
            if (view === 'month') {
                newDate = new Date(mDate.getFullYear(), mDate.getMonth() - 1, 1);
            } else if (view === 'week') {
                newDate = new Date(mDate.getFullYear(), mDate.getMonth(), mDate.getDate() - 7, 1);
            } else {
                newDate = new Date(mDate.getFullYear(), mDate.getMonth(), mDate.getDate() - 1, 1);
            }
            toolbar.onNavigate('prev', newDate);
        };
        const goToNext = () => {
            let view = viewState;
            let mDate = toolbar.date;
            let newDate;
            if (view === 'month') {
                newDate = new Date(mDate.getFullYear(), mDate.getMonth() + 1, 1);
            } else if (view === 'week') {
                newDate = new Date(mDate.getFullYear(), mDate.getMonth(), mDate.getDate() + 7, 1);
            } else {
                newDate = new Date(mDate.getFullYear(), mDate.getMonth(), mDate.getDate() + 1, 1);
            }
            toolbar.onNavigate('next', newDate);
        };

        const goToToday = () => {
            const now = new Date();
            toolbar.date.setMonth(now.getMonth());
            toolbar.date.setYear(now.getFullYear());
            toolbar.onNavigate('current');
        };

        const goToBackYear = () => {
            let mDate = toolbar.date;
            let newDate = new Date(mDate.getFullYear() - 1, 1);
            toolbar.onNavigate('prev', newDate);
        };

        const goToNextYear = () => {
            let mDate = toolbar.date;
            let newDate = new Date(mDate.getFullYear() + 1, 1);
            toolbar.onNavigate('next', newDate);
        };

        const month = () => {
            const date = moment(toolbar.date);
            let month = date.format('MMMM');

            return <span className="rbc-toolbar-label">{month}</span>;
        };
        const year = () => {
            const date = moment(toolbar.date);
            let year = date.format('YYYY');

            return (
                <span className="rbc-btn-group">
                    {viewState === 'month' && (
                        <button type="button" onClick={goToBackYear}>
                            <span className="prev-icon">&#8249;&#8249;</span>
                        </button>
                    )}
                    <span className="rbc-toolbar-label">{year}</span>
                    {viewState === 'month' && (
                        <button type="button" onClick={goToNextYear}>
                            <span className="prev-icon">&#8250;&#8250;</span>
                        </button>
                    )}
                </span>
            );
        };

        const day = () => {
            let view = viewState;
            const date = moment(toolbar.date);
            let day;
            if (view === 'day') {
                day = date.format('ddd') + ' ' + date.format('Do');
            }
            return <span className="rbc-toolbar-label">{day}</span>;
        };

        return (
            <div className="rbc-toolbar">
                {month()}
                {year()}
                {day()}
                <span className="rbc-btn-group">
                    <button type="button" onClick={goToBack}>
                        <span className="prev-icon">&#8249;</span>
                    </button>
                    <button type="button" onClick={goToToday}>
                        <span className="next-icon">Today</span>
                    </button>
                    <button type="button" onClick={goToNext}>
                        <span className="next-icon">&#8250;</span>
                    </button>
                </span>
                <span className="rbc-btn-group">
                    <button className="rbc-active" onClick={goToMonthView}>
                        <span className="label-filter-off">Month</span>
                    </button>
                    <button onClick={goToDayView}>
                        <span className="label-filter-off">Day</span>
                    </button>
                    <button onClick={goToWeekView}>
                        <span className="label-filter-off">Week</span>
                    </button>
                </span>
            </div>
        );
    };
    return (
        <CalendarWrapper>
            <Calendar
                selectable
                // onSelectEvent={onEventClick}
                onSelectSlot={onSlotChange}
                events={events}
                startAccessor="startTime"
                endAccessor="endTime"
                defaultDate={moment().toDate()}
                localizer={localizer}
                onNavigate={(date, view) => handleNavigate(date, view)}
                onRangeChange={(date, view) => handleRange(date, view)}
                components={{
                    event: Event,
                    // toolbar: getCustomToolbar,
                    toolbar: CustomToolbar,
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
        </CalendarWrapper>
    );
};

export default CalendarView;

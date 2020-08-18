import React from 'react';
import moment from 'moment';
import { useSelector } from 'react-redux';

import { DefaultStore } from '../../../core/model/store.model';
import Card from '../../../components/Card/component';
import { AgendaLayout } from '../CalendarStyle';
import store from '../../../store';
import { navigateLabels } from '../../../core/config/constants';
import { formatDate, convertDate } from '../../../core/utils/calendarHelper';

const CustomAgenda = (props) => {
    const events = useSelector((state: DefaultStore) => state.calendar.events);
    return (
        <AgendaLayout>
            <div className="rbc-agenda-view">
                {events.map((event) => (
                    <Card eventDetails={event} />
                ))}
                {events.length === 0 && <div> No Events for this period</div>}
            </div>
        </AgendaLayout>
    );
};
CustomAgenda.title = (date) => {
    const state: any = store.getState();
    switch (state?.calendar?.selectedView) {
        case 'week':
            return `${convertDate('startOf', { date: date, key: 'week', format: 'MMMM DD' })} - ${convertDate('endOf', {
                date: date,
                key: 'week',
                format: 'DD',
            })}`;
        case 'day':
            return `${moment(date).format('dddd MMM DD')}`;
        default:
            return `${moment(date).format('MMMM YYYY')}`;
    }
};
CustomAgenda.range = (date) => {
    const state: any = store.getState();
    const previousView = state?.calendar?.selectedView;
    if (previousView !== 'month') {
        let start =
            previousView === 'week'
                ? (convertDate('startOf', { date: date, key: 'week', format: 'MM/DD/YYYY' }) as string)
                : (formatDate(date) as string);
        let end =
            previousView === 'week'
                ? (convertDate('endOf', { date: date, key: 'week', format: 'MM/DD/YYYY' }) as string)
                : (convertDate('add', { date: date, count: 7, key: 'day', format: 'MM/DD/YYYY' }) as string);

        let current = start;
        let range: any = [];

        while (new Date(current) <= new Date(end)) {
            range.push(current);
            current = convertDate('add', { date: current, count: 1, key: 'day', format: 'MM/DD/YYYY' }) as string;
        }
        return range;
    } else {
        return {
            start: convertDate('startOf', { date: date, key: 'month', format: 'MM/DD/YYYY hh:mm:ss a' }),
            end: convertDate('endOf', { date: date, key: 'month', format: 'MM/DD/YYYY hh:mm:ss a' }),
        };
    }
};
CustomAgenda.navigate = (date, action) => {
    const state: any = store.getState();
    const previousView = state?.calendar?.selectedView;
    const length = previousView === 'month' ? 1 : 7;
    return date;
    //TODO : enabling previous and next button for agenda view
    // switch (action) {
    //     case navigateLabels.PREVIOUS:
    //         const startDateTime = moment(date).subtract(length, previousView).format('MM/DD/YYYY hh:mm:ss a');
    //         return {
    //             start: moment(date).subtract(length, previousView).format('MM/DD/YYYY hh:mm:ss a'),
    //             end: moment(startDateTime).endOf('month').format('MM/DD/YYYY hh:mm:ss a'),
    //         };

    //     case navigateLabels.NEXT:
    //         const startDate = moment(date).add(length, previousView).format('MM/DD/YYYY hh:mm:ss a');
    //         return {
    //             start: moment(date).add(length, previousView).format('MM/DD/YYYY hh:mm:ss a'),
    //             end: moment(startDate).endOf('month').format('MM/DD/YYYY hh:mm:ss a'),
    //         };

    //     default:
    //         return date;
    // }
};
export default CustomAgenda;

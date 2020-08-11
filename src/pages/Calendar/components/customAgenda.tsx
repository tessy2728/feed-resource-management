import React from 'react';
import moment from 'moment';
import { useSelector } from 'react-redux';

import { DefaultStore } from '../../../core/model/store.model';
import Card from '../../../components/Card/component';
import { AgendaLayout } from '../CalendarStyle';
import store from '../../../store';
import { navigateLabels } from '../../../core/config/constants';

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
            return `${moment(date).startOf('week').format('MMMM DD')} - ${moment(date).endOf('week').format('DD')}`;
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
                ? moment(date).startOf('week').format('MM/DD/YYYY')
                : moment(date).format('MM/DD/YYYY');
        let end =
            previousView === 'week'
                ? moment(date).endOf('week').format('MM/DD/YYYY')
                : moment(date).add(7, 'day').format('MM/DD/YYYY');

        let current = start;
        let range: any = [];

        while (new Date(current) <= new Date(end)) {
            range.push(current);
            current = moment(current).add(1, 'day').format('MM/DD/YYYY');
        }
        return range;
    } else {
        return {
            start: moment(date).startOf('month').format('MM/DD/YYYY hh:mm:ss a'),
            end: moment(date).endOf('month').format('MM/DD/YYYY hh:mm:ss a'),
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

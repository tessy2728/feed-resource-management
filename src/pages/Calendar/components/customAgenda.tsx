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
    return `My awesome ${state?.calendar?.selectedView}`;
};
CustomAgenda.range = (date) => {
    const state: any = store.getState();
    const previousView = state?.calendar?.selectedView;
    if (previousView === 'week' || previousView === 'day') {
        let start = moment(date).format('MM/DD/YYYY');
        let end = moment(date).add(7, 'day').format('MM/DD/YYYY');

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
    switch (action) {
        case navigateLabels.PREVIOUS:
            const startDateTime = moment(date).subtract(length, previousView).format('MM/DD/YYYY hh:mm:ss a');
            return {
                start: moment(date).subtract(length, previousView).format('MM/DD/YYYY hh:mm:ss a'),
                end: moment(startDateTime).endOf('month').format('MM/DD/YYYY hh:mm:ss a'),
            };

        case navigateLabels.NEXT:
            const startDate = moment(date).add(length, previousView).format('MM/DD/YYYY hh:mm:ss a');
            return {
                start: moment(date).add(length, previousView).format('MM/DD/YYYY hh:mm:ss a'),
                end: moment(startDate).endOf('month').format('MM/DD/YYYY hh:mm:ss a'),
            };

        default:
            return date;
    }
};
export default CustomAgenda;

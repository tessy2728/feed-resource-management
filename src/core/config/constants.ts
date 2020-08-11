import { Calendar, momentLocalizer } from 'react-big-calendar';

export const EMAIL_REGEX = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/;

export const navigateLabels = {
    PREVIOUS: 'PREV',
    NEXT: 'NEXT',
    TODAY: 'TODAY',
};
export const viewLabels = {
    MONTH: 'month',
    WEEK: 'week',
    DAY: 'day',
    AGENDA: 'agenda',
};
export const EventTypeList = [
    { id: 1, label: 'Team meeting' },
    { id: 2, label: 'Project familiarization' },
    { id: 3, label: 'Technical discussion' },
    { id: 4, label: 'Training' },
];

export const validationText = {
    requireTitle: 'Title Required',
    requireType: 'Type Required',
    requireParticipant: 'Requires atleast one participant ',
    endDateText: 'End date cannot be before Start date. ',
    startDateText: 'Cannot select past date time',
};

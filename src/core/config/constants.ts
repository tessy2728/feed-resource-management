import { Calendar, momentLocalizer } from 'react-big-calendar';

export const EMAIL_REGEX = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/;

export const events = [
    {
        id: 0,
        title: 'All Day Event very long title',
        allDay: true,
        start: new Date(2020, 7, 0),
        end: new Date(2020, 7, 1),
        description: 'sdsdsdsdsdsdsdsd',
    },
    {
        id: 1,
        title: 'Long Event',
        start: new Date(2019, 3, 7),
        end: new Date(2019, 3, 10),
        description: 'yyyyyyyyyyyyyyyyyy',
    },
    {
        id: 2,
        title: 'Right now Time Event',
        start: new Date(),
        end: new Date(),
        description: 'cddffffffffdfdfdfd',
    },
];

export const EventTypeList = [
    { id: 1, label: 'Team meeting' },
    { id: 2, label: 'Project familiarization' },
    { id: 3, label: 'Technical discussion' },
    { id: 4, label: 'Training' },
];

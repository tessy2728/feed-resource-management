import moment from 'moment';

export const formatUtcDate = (data) => new Date(moment(data).utc().format('MM/DD/YYYY HH:mm:ss'));

export const formatDate = (date) => moment(date).format('MM/DD/YYYY hh:mm:ss a');

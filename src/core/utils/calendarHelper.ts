import moment from 'moment';

export const formatDate = (data) => new Date(moment(data).utc().format('MM/DD/YYYY HH:mm:ss'));

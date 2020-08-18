import moment from 'moment';

export const formatUtcDate = (data) => new Date(moment(data).utc().format('MM/DD/YYYY HH:mm:ss'));

export const formatDateTime = (date) => moment(date).format('MM/DD/YYYY hh:mm:ss a');
export const formatDate = (date) => moment(date).format('MM/DD/YYYY');

export const convertDate = (type, options) => {
    switch (type) {
        case 'add':
            return moment(options?.date).add(options?.count, options?.key).format(options?.formatType);
        case 'subtract':
        case 'endOf':
            return moment(options?.date).endOf(options?.key).format(options?.format);
        case 'startOf':
            return moment(options?.date).startOf(options?.key).format(options?.format);
        default:
    }
};

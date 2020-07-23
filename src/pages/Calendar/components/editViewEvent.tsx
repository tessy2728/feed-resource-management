import React, { useEffect } from 'react';
import moment from 'moment';
import Chip from '@material-ui/core/Chip';
import { useDispatch, useSelector } from 'react-redux';

import { getEventDetails } from '../../../slices/calendarSlice';
import { ViewEventWrapper } from '../CalendarStyle';

const EditViewEvent = (props) => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getEventDetails(props.event.id));
    });
    return (
        <ViewEventWrapper>
            <div>
                <span title={props.event.title} className="title">
                    {props.event.title}
                </span>
                <span>
                    <Chip size="small" variant="outlined" label={props.event.type} className="chip" />
                </span>
            </div>
            <div>
                {moment(props.event.startTime).format('dddd, MMM DD . hh:mm a')}&nbsp;-&nbsp;
                {moment(props.event.endTime).format('hh:mm a')}
            </div>
        </ViewEventWrapper>
    );
};

export default EditViewEvent;

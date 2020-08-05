import React from 'react';
import moment from 'moment';
import Chip from '@material-ui/core/Chip';
import AccessTimeIcon from '@material-ui/icons/AccessTime';
import NotificationsIcon from '@material-ui/icons/Notifications';

import { CardLayout, LeftContent, Content, RightContent } from './style';
const Card = (props) => {
    return (
        <CardLayout>
            <LeftContent>
                <span>{moment(props.eventDetails.startTime).format('DD')}</span>
                <span className="month">{moment(props.eventDetails.startTime).format('MMMM')}</span>
                <span className="year">{moment(props.eventDetails.startTime).format('YYYY')}</span>
            </LeftContent>
            <Content>
                <div className="list-type">
                    <Chip size="small" variant="outlined" label={props.eventDetails.type} className="chip" />
                </div>
                <div className="list-title">
                    <NotificationsIcon className="bell-icon" />
                    <span title={props.eventDetails.title}>{props.eventDetails.title}</span>
                </div>
                <div className="time-span">
                    <AccessTimeIcon className="time-icon" />
                    <span>
                        {moment(props.eventDetails.startTime).format('hh:mm a')}&nbsp;-&nbsp;
                        {moment(props.eventDetails.endTime).format('hh:mm a')}
                    </span>
                </div>
            </Content>
            <RightContent></RightContent>
        </CardLayout>
    );
};
export default Card;

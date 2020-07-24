import React, { useEffect } from 'react';
import moment from 'moment';
import Chip from '@material-ui/core/Chip';
import { useDispatch, useSelector } from 'react-redux';
import MUIList from '@material-ui/core/List';
import ExpansionPanel from '@material-ui/core/ExpansionPanel';
import ExpansionPanelSummary from '@material-ui/core/ExpansionPanelSummary';
import ExpansionPanelDetails from '@material-ui/core/ExpansionPanelDetails';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import GroupAddOutlinedIcon from '@material-ui/icons/GroupAddOutlined';
import PermContactCalendarOutlinedIcon from '@material-ui/icons/PermContactCalendarOutlined';
import SubjectIcon from '@material-ui/icons/Subject';
import TodayIcon from '@material-ui/icons/Today';
import MUIListItem from '@material-ui/core/ListItem';

import { getEventDetails } from '../../../slices/calendarSlice';
import { ViewEventWrapper, FieldWrapper } from '../CalendarStyle';
import { DefaultStore } from '../../../core/model/store.model';

const EditViewEvent = (props) => {
    const dispatch = useDispatch();
    const eventDetails = useSelector((state: DefaultStore) => state.calendar.selectedEvent);
    useEffect(() => {
        dispatch(getEventDetails(props.event.id));
    }, []);
    return (
        <ViewEventWrapper>
            <div style={{ marginLeft: '36px' }}>
                <span title={props.event.title} className="title">
                    {props.event.title}
                </span>
                <span>
                    <Chip size="small" variant="outlined" label={props.event.type} className="chip" />
                </span>
            </div>
            <div style={{ marginLeft: '38px' }}>
                {moment(props.event.startTime).format('dddd, MMM DD . hh:mm a')}&nbsp;-&nbsp;
                {moment(props.event.endTime).format('hh:mm a')}
            </div>
            <FieldWrapper>
                <GroupAddOutlinedIcon className="participant-icon" />
                <ExpansionPanel className="list">
                    <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>Participants</ExpansionPanelSummary>
                    <ExpansionPanelDetails>
                        <MUIList>
                            {eventDetails?.user?.map((item) => (
                                <MUIListItem>
                                    <Chip size="small" variant="outlined" label={item.user.fullName} className="chip" />
                                </MUIListItem>
                            ))}
                        </MUIList>
                    </ExpansionPanelDetails>
                </ExpansionPanel>
            </FieldWrapper>
            {props.event?.details && (
                <FieldWrapper>
                    <SubjectIcon className="icon" />
                    <div>{props.event.details}</div>
                </FieldWrapper>
            )}
            {props.event.takenBy && (
                <FieldWrapper>
                    <PermContactCalendarOutlinedIcon className="icon" />
                </FieldWrapper>
            )}
            <FieldWrapper>
                <TodayIcon className="icon" />
                <div>{props.event.createdBy}</div>
            </FieldWrapper>
        </ViewEventWrapper>
    );
};

export default EditViewEvent;

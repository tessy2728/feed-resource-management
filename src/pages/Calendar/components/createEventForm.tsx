import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Formik, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import moment from 'moment';
import DateFnsUtils from '@date-io/date-fns';
import { parse, isDate, format } from 'date-fns';
import { MuiPickersUtilsProvider, DateTimePicker } from '@material-ui/pickers';
import InputLabel from '@material-ui/core/InputLabel';
import AccessTimeIcon from '@material-ui/icons/AccessTime';
import SubjectIcon from '@material-ui/icons/Subject';
import GroupWorkOutlinedIcon from '@material-ui/icons/GroupWorkOutlined';
import GroupAddOutlinedIcon from '@material-ui/icons/GroupAddOutlined';
import PermContactCalendarOutlinedIcon from '@material-ui/icons/PermContactCalendarOutlined';
import Button from '@material-ui/core/Button';
import { DefaultStore } from '../../../core/model/store.model';
import { FieldWrapper, FlexColumn, CreateEventFormLayout, ButtonWrapper } from '../CalendarStyle';
import FormikField from '../../../components/FormikField/component';
import ChipsArray from '../../../components/Pills/component';
import TextArea from '../../../components/TextArea/component';
import TodayIcon from '@material-ui/icons/Today';
import { EventTypeList, validationText } from '../../../core/config/constants';
import AutoComplete from '../../../components/AutoCompleteInvities/component';
import SingleAutoComplete from '../../../components/AutoComplete/Component';
import AutoCompleteTags from '../../../components/AutoCompleteTags/component';
import { formatDate, convertDate } from '../../../core/utils/calendarHelper';
import { colors } from '@material-ui/core';

export const CreateEventForm = (props) => {
    const { isSubmitting, handleClose, handleSubmit, startDate, event } = props;
    const [startDatevalue, setStartDatevalue] = useState(event?.startTime ? new Date(event.startTime) : startDate);
    const endDateTemp = convertDate('add', {
        date: startDate,
        count: 1,
        key: 'h',
        format: 'MM/DD/YYYY hh:mm:ss a',
    }) as string;
    const [takenValue, setTakenValue] = useState({});
    const [groupValue, setGroupValue] = useState([]);
    const [participantValue, setParticipantValue] = useState([]);
    const [endDatevalue, setEndDatevalue] = useState(event?.endTime ?? endDateTemp);
    const [initialValues, setInitialValues]: any = useState({
        title: event?.title ?? '',
        type: event?.type ?? '',
        groups: event?.group ?? [],
        startTime: startDatevalue,
        endTime: endDatevalue,
        invitees: event?.user ?? [],
        details: event?.details ?? '',
        takenBy: event?.takenBy ?? '',
    });
    const parseDateString = (value, originalValue) => {
        console.log('value', value);
        const parsedDate = isDate(originalValue)
            ? originalValue
            : parse(originalValue, 'dd/MM/yyyy hh:mm:ss aaaa', new Date());

        console.log(originalValue);
        console.log(parsedDate);
        return parsedDate;
    };
    const ValidationSchema = Yup.object().shape({
        title: Yup.string().required(validationText.requireTitle),
        type: Yup.string().required(validationText.requireType),
        invitees: Yup.string().when('groups', (groups, schema) => {
            return schema.test({
                test: (value) => groups && groups.length !== 0,
                message: validationText.requireParticipant,
            });
        }),
        //startTime: Yup.date().transform(parseDateString).min(new Date(), validationText.startDateText),
        startTime: Yup.date().min(new Date(), validationText.startDateText),
        endTime: Yup.date().when('startTime', (startTime, schema) => {
            return (
                (startTime && schema.min(startTime, validationText.endDateText)) ||
                schema.min(new Date(), validationText.endDateText)
            );
        }),
        takenBy: Yup.string().when('type', {
            is: (val) => val && (val === 'Training' || val === 'Project familiarization'),
            then: Yup.string().required('This field is required now'),
            otherwise: Yup.string().notRequired(),
        }),
        // endTime: Yup.date()
        //     .transform(parseDateString)
        //     .when('startTime', (startTime, schema) => {
        //         console.log(startTime);
        //         console.log();

        //         return (
        //             (parseDateString(startTime, startTime) &&
        //                 schema.min(parseDateString(startTime, startTime), validationText.endDateText)) ||
        //             schema.min(new Date(), validationText.endDateText)
        //         );
        //     }),
    });

    const skillset = useSelector((state: DefaultStore) => state.calendar.skillset);
    useEffect(() => {
        setStartDatevalue(event?.startTime ?? startDate);
        setEndDatevalue(event?.endTime ?? endDateTemp);
        setInitialValues({
            title: event?.title ?? '',
            type: event?.type ?? '',
            groups: event?.group ?? [],
            startTime: event?.startTime ? parseDateString(event.startTime, event.startTime) : startDate,
            endTime: event?.endTime ? parseDateString(event?.endTime, event?.endTime) : new Date(endDateTemp),
            // startTime: event?.startTime
            //     ? moment(event.startTime, 'MM/DD/YYYY hh:mm:ss a').format('DD/MM/YYYY hh:mm:ss a')
            //     : startDate,
            // endTime: event?.endTime
            //     ? moment(event?.endTime, 'MM/DD/YYYY hh:mm:ss a').format('DD/MM/YYYY hh:mm:ss a')
            //     : new Date(endDateTemp),
            invitees: event?.user ?? [],
            details: event?.details ?? '',
            takenBy: event?.takenBy ?? '',
        });
    }, [JSON.stringify(event)]);
    useEffect(() => {
        if (event?.startTime !== startDatevalue) {
            setEndDatevalue(
                convertDate('add', {
                    date: startDatevalue,
                    count: 1,
                    key: 'h',
                    format: 'MM/DD/YYYY hh:mm:ss a',
                }) as string,
            );
        }
    }, [startDatevalue]);
    return (
        <Formik
            enableReinitialize={true}
            initialValues={initialValues}
            validationSchema={ValidationSchema}
            onSubmit={handleSubmit}
        >
            {({ setFieldValue, errors, touched, values }) => {
                values.endTime = endDatevalue;
                console.log(errors);
                return (
                    <Form name="Add event" method="post">
                        <MuiPickersUtilsProvider utils={DateFnsUtils}>
                            <CreateEventFormLayout>
                                <FormikField
                                    name="title"
                                    fullWidth
                                    className="event-title"
                                    placeholder="Add Event Title"
                                    autoComplete="off"
                                    disabled={props.isViewEvent}
                                    onChange={(e) => {
                                        setFieldValue('title', e.target.value);
                                    }}
                                />
                                <FlexColumn className="pills">
                                    <ChipsArray
                                        size="small"
                                        variant="outlined"
                                        color="#192D3E"
                                        name="type"
                                        disabled={props.isViewEvent}
                                        selectedType={event?.type ?? ''}
                                        dataList={EventTypeList}
                                        handleClick={(value) => setFieldValue('type', value.label)}
                                    />
                                    {touched.type && errors.type ? <div className="error">{errors.type}</div> : null}
                                </FlexColumn>
                                <FieldWrapper>
                                    <GroupWorkOutlinedIcon className="icon" />
                                    <AutoCompleteTags
                                        onChange={(values) => {
                                            setGroupValue(values);
                                            const data = values.map((value) => value.id);
                                            setFieldValue('groups', data);
                                        }}
                                        multiple
                                        disabled={props.isViewEvent}
                                        value={event?.group ?? groupValue}
                                        name="groups"
                                        listType="group"
                                        className="teams"
                                        options={skillset}
                                        tagPlaceHolder="Add Teams"
                                    />
                                </FieldWrapper>
                                <FieldWrapper>
                                    <AccessTimeIcon className="icon time-icon" />
                                    <FlexColumn>
                                        <DateTimePicker
                                            name="startTime"
                                            label="Start"
                                            className="field-width"
                                            disablePast={!props.isViewEvent}
                                            onChange={(values) => {
                                                setStartDatevalue(values);
                                                setFieldValue('startTime', values);
                                            }}
                                            disabled={props.isViewEvent}
                                            value={startDatevalue}
                                            format="dd/MM/yyyy hh: mm a"
                                            autoComplete="off"
                                        />
                                        {touched.startTime && errors.startTime ? (
                                            <div className="error">{errors.startTime}</div>
                                        ) : null}
                                    </FlexColumn>
                                    <FlexColumn>
                                        <DateTimePicker
                                            name="endTime"
                                            label="End"
                                            className="field-width"
                                            disablePast={!props.isViewEvent}
                                            onChange={(values) => {
                                                setEndDatevalue(values ? values.toString() : '');
                                                setFieldValue('endTime', values);
                                            }}
                                            disabled={props.isViewEvent}
                                            value={endDatevalue}
                                            format="dd/MM/yyyy hh: mm a"
                                            autoComplete="off"
                                        />
                                        {touched.endTime && errors.endTime ? (
                                            <div className="error">{errors.endTime}</div>
                                        ) : null}
                                    </FlexColumn>
                                </FieldWrapper>
                                <FlexColumn>
                                    <FieldWrapper>
                                        <GroupAddOutlinedIcon className="icon" />
                                        <AutoComplete
                                            onChange={(values) => {
                                                setParticipantValue(values);
                                                const data = values.map((value) =>
                                                    value.user ? value.user.id : value.id,
                                                );
                                                setFieldValue('invitees', data);
                                            }}
                                            multiple
                                            value={event?.user ?? participantValue}
                                            name="invitees"
                                            disabled={props.isViewEvent}
                                            listType="participants"
                                        />
                                    </FieldWrapper>
                                    {touched.invitees && errors.invitees ? (
                                        <div className="error participant-error">{errors.invitees}</div>
                                    ) : null}
                                </FlexColumn>
                                <FieldWrapper>
                                    <SubjectIcon className="icon" />
                                    <FlexColumn className="full-width">
                                        <TextArea
                                            name="details"
                                            label="Description"
                                            type="text"
                                            className="textarea-wrapper"
                                            placeholder="Add event description"
                                            multiline
                                            // fullWidth
                                            autoComplete="off"
                                            disabled={props.isViewEvent}
                                        />
                                    </FlexColumn>
                                </FieldWrapper>
                                {(values.type === 'Training' ||
                                    values.type === 'Project familiarization' ||
                                    (values.type === '' &&
                                        (event?.type === 'Training' || event?.type === 'Project familiarization'))) && (
                                    <FlexColumn>
                                        <FieldWrapper>
                                            <PermContactCalendarOutlinedIcon className="icon" />
                                            <SingleAutoComplete
                                                onChange={(values) => {
                                                    setTakenValue(values);
                                                    setFieldValue('takenBy', values.id);
                                                }}
                                                value={takenValue}
                                                defaultValue={props.event?.takenBy ?? ''}
                                                name="takenBy"
                                                listType="participants"
                                                placeholder="Taken by"
                                            />
                                        </FieldWrapper>
                                        {errors.takenBy ? (
                                            <div className="error participant-error">{errors.takenBy}</div>
                                        ) : null}
                                    </FlexColumn>
                                )}
                                {props.isViewEvent && (
                                    <FieldWrapper>
                                        <TodayIcon style={{ margin: '3px 10px 0 0' }} />
                                        <div style={{ marginTop: '6px' }}>{event.createdBy?.fullName}</div>
                                    </FieldWrapper>
                                )}
                                {!props.isViewEvent && (
                                    <ButtonWrapper>
                                        <Button type="button" onClick={handleClose}>
                                            Cancel
                                        </Button>
                                        {!props.view ? (
                                            <Button type="submit" className="primaryButton" disabled={isSubmitting}>
                                                {isSubmitting
                                                    ? props.event?.title
                                                        ? `Editing`
                                                        : `Creating...`
                                                    : props.event?.title
                                                    ? `Edit`
                                                    : `Create`}
                                            </Button>
                                        ) : null}
                                    </ButtonWrapper>
                                )}
                            </CreateEventFormLayout>
                        </MuiPickersUtilsProvider>
                    </Form>
                );
            }}
        </Formik>
    );
};

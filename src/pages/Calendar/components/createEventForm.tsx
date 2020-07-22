import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Formik, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { DateTimePicker } from 'formik-material-ui-pickers';
import DateFnsUtils from '@date-io/date-fns';
import { MuiPickersUtilsProvider } from '@material-ui/pickers';
import InputLabel from '@material-ui/core/InputLabel';
import AccessTimeIcon from '@material-ui/icons/AccessTime';
import SubjectIcon from '@material-ui/icons/Subject';
import GroupWorkOutlinedIcon from '@material-ui/icons/GroupWorkOutlined';
import GroupAddOutlinedIcon from '@material-ui/icons/GroupAddOutlined';
import Button from '@material-ui/core/Button';
import { DefaultStore } from '../../../core/model/store.model';
import { FieldWrapper, FlexColumn, CreateEventFormLayout, ButtonWrapper } from '../CalendarStyle';
import FormikField from '../../../components/FormikField/component';
import ChipsArray from '../../../components/Pills/component';
import TextArea from '../../../components/TextArea/component';
import { EventTypeList } from '../../../core/config/constants';
import AutoComplete from '../../../components/AutoCompleteInvities/component';

export const CreateEventForm = (props) => {
    const { isSubmitting, handleClose, handleSubmit, startDate } = props;
    const [initialValues, setInitialValues]: any = useState({
        title: '',
        type: '',
        groups: [],
        startTime: new Date(),
        endTime: new Date(),
        invitees: [],
        details: '',
    });
    const formRef = useRef() as any;
    const ValidationSchema = Yup.object().shape({
        title: Yup.string().required('Title Required'),
        type: Yup.string().required('Type Required'),
        invitees: Yup.string().required('Participants Required'),
    });
    const skillset = useSelector((state: DefaultStore) => state.calendar.skillset);
    return (
        <Formik
            enableReinitialize={true}
            innerRef={formRef}
            initialValues={initialValues}
            validationSchema={ValidationSchema}
            onSubmit={handleSubmit}
        >
            {({ setFieldValue, errors, touched }) => (
                <Form name="Add event" method="post">
                    <MuiPickersUtilsProvider utils={DateFnsUtils}>
                        <CreateEventFormLayout>
                            <FormikField
                                name="title"
                                fullWidth
                                className="event-title"
                                placeholder="Add Event Title"
                                autoComplete="off"
                            />
                            <FlexColumn className="pills">
                                <ChipsArray
                                    size="small"
                                    variant="outlined"
                                    color="#192D3E"
                                    name="type"
                                    dataList={EventTypeList}
                                    handleClick={(value) => setFieldValue('type', value.label)}
                                />
                                {touched.type && errors.type ? <div className="error">{errors.type}</div> : null}
                            </FlexColumn>
                            <FieldWrapper>
                                <GroupWorkOutlinedIcon className="icon" />
                                <AutoComplete
                                    onChange={(values) => {
                                        const data = values.map((value) => value.id);
                                        setFieldValue('groups', data);
                                    }}
                                    multiple
                                    name="groups"
                                    listType="group"
                                    options={skillset}
                                    placeHolder="Add Types"
                                />
                            </FieldWrapper>
                            <FieldWrapper>
                                <AccessTimeIcon className="icon time-icon" />
                                <FormikField
                                    name="startTime"
                                    label="Start"
                                    inputclass="multi-field-width"
                                    className="field-width"
                                    component={DateTimePicker}
                                    disablePast
                                    value={startDate}
                                    format="dd/MM/yyyy hh: mm a"
                                    autoComplete="off"
                                />
                                <FormikField
                                    name="endTime"
                                    label="End"
                                    inputclass="multi-field-width"
                                    className="field-width"
                                    component={DateTimePicker}
                                    disablePast
                                    value={startDate}
                                    format="dd/MM/yyyy hh: mm a"
                                    autoComplete="off"
                                />
                            </FieldWrapper>
                            <FlexColumn>
                                <FieldWrapper>
                                    <GroupAddOutlinedIcon className="icon" />
                                    <AutoComplete
                                        onChange={(values) => {
                                            const data = values.map((value) => value.id);
                                            setFieldValue('invitees', data);
                                        }}
                                        multiple
                                        name="invitees"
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
                                        fullWidth
                                        autoComplete="off"
                                    />
                                </FlexColumn>
                            </FieldWrapper>
                            <ButtonWrapper>
                                <Button type="button" onClick={handleClose}>
                                    Cancel
                                </Button>
                                {!props.view ? (
                                    <Button type="submit" className="primaryButton" disabled={isSubmitting}>
                                        {isSubmitting ? `Creating...` : `Create`}
                                    </Button>
                                ) : null}
                            </ButtonWrapper>
                        </CreateEventFormLayout>
                    </MuiPickersUtilsProvider>
                </Form>
            )}
        </Formik>
    );
};

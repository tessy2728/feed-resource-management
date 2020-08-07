import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field } from 'formik';
import moment from 'moment';

import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import get from 'lodash/get';

import axios from '../../../core/axios/index';
import { addComponentFunction, editComponentFunction } from '../../../slices/addComponentSlice';
import { componentStatusFilter } from '../../../core/utils/selectFilter';
import AutoComplete from '../../../components/AutoComplete/Component';

interface ManageComponentProps {
    submitted: boolean;
    initialState: any;
    submitError: any;
    edit?: boolean;
    toggleDialogBox: Function;
}

interface TechnologyType {
    tag: string;
    id?: string;
}

const minDate = new Date('01/01/2000');

const ValidationSchema = Yup.object().shape({
    name: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
    startDate: Yup.date().min(minDate, 'Invald date!').required('Required'),
    owner: Yup.object()
        .shape({ id: Yup.string().required('Required') })
        .nullable(),
    assignee: Yup.object()
        .shape({ id: Yup.string().required('Required') })
        .nullable(),
    description: Yup.string().min(2, 'Too Short!').max(250, 'Too Long!').required('Required'),
    technology: Yup.object()
        .shape({ id: Yup.string().required('Required') })
        .nullable(),
    status: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
    repoUrl: Yup.string(),
    npmUrl: Yup.string(),
    documentationUrl: Yup.string(),
});

const ManageComponent = (props: ManageComponentProps) => {
    const formRef = useRef() as any;
    const dispatch = useDispatch();
    const [submitted, setSubmitted] = useState(false);
    const [technologyList, setTechnologyList] = React.useState<TechnologyType[]>([]);

    const dateToday = moment().format('YYYY-MM-DD');

    const getTechnologyList = async () => {
        const response = await axios.get('project/tag?limit=20&skip=0');
        const technologies = await response.data;
        response.data.unshift({ id: '', tag: 'Technology' });
        if (technologies) {
            setTechnologyList(Object.keys(technologies).map((key) => technologies[key]) as TechnologyType[]);
        }
    };

    useEffect(() => {
        getTechnologyList();
    }, []);

    let initialValues = {
        name: '',
        description: '',
        owner: {},
        assignee: {},
        technology: '',
        startDate: dateToday,
        status: '',
        repoUrl: '',
        npmUrl: '',
        documentationUrl: '',
        notes: '',
    };

    const checkValidation = async (form) => {
        const res = await form.validateForm();

        if (Object.keys(res).length > 0) {
            props.submitError();
        } else {
            form.handleSubmit();
        }
    };

    useEffect(() => {
        if (props.submitted) {
            if (formRef.current) {
                setSubmitted(true);
                checkValidation(formRef.current);
            }
        }
    }, [props.submitted, props.initialState]);

    if (props.edit) {
        initialValues = {
            ...props.initialState,
            technology: (props.initialState.technology && props.initialState.technology.id) || '',
            startDate: moment(props.initialState.startDate).format('YYYY-MM-DD'),
        };
    }

    const parseData = (values) => {
        let { owner, assignee, notes, startDate } = values;
        if (values.owner) {
            owner = values.owner.id;
        }

        if (values.assignee) {
            assignee = values.assignee.id;
        }

        if (notes === '') {
            notes = [];
        } else {
            notes = [`${notes}`];
        }
        startDate = new Date(values.startDate).toISOString();
        return { ...values, owner, assignee, notes, startDate };
    };

    const parseEditData = (values) => {
        const { name, description, status, technology, repoUrl, npmUrl, documentationUrl } = values;
        let { assignee, startDate } = values;

        if (values.assignee) {
            assignee = values.assignee.id;
        } else {
            assignee = values.owner.id;
        }
        startDate = new Date(values.startDate).toISOString();

        return { name, description, status, technology, startDate, repoUrl, npmUrl, documentationUrl, assignee };
    };

    const onSubmit = (values, { resetForm }) => {
        resetForm();
        if (props.edit) {
            const editValues = parseEditData(values);
            dispatch(editComponentFunction('/component/' + props.initialState.id, editValues));
        } else {
            const parsedData = parseData(values);
            dispatch(addComponentFunction('/component', parsedData));
        }

        props.toggleDialogBox(false);
    };

    return (
        <React.Fragment>
            <Formik
                enableReinitialize={true}
                innerRef={formRef}
                initialValues={initialValues}
                validationSchema={ValidationSchema}
                onSubmit={onSubmit}
            >
                {({ values, errors, setFieldTouched, setFieldValue }) => (
                    <Form>
                        <div className="modal-body-content">
                            <div className="row">
                                <div className="col-12">
                                    <label>Name</label>
                                    <Field
                                        name="name"
                                        placeholder="Name"
                                        className={errors.name && submitted ? 'input-danger' : 'as'}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Description</label>
                                    <Field
                                        component="textarea"
                                        name="description"
                                        placeholder="Enter Description"
                                        className={errors.description && submitted ? 'input-danger' : ''}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Owner</label>
                                    <AutoComplete
                                        errors={get(errors, `owner`, false) && submitted}
                                        onChange={(e) => {
                                            if (!props.edit && Object.keys(values.assignee).length == 0) {
                                                setFieldTouched(`assignee`, true);
                                                setFieldValue(`assignee`, e, true);
                                            }
                                            setFieldTouched(`owner`, true);
                                            setFieldValue(`owner`, e);
                                        }}
                                        defaultValue={values.owner ? values.owner : values.owner || ''}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Technology</label>
                                    <Field
                                        as="select"
                                        name="technology"
                                        className={
                                            errors.technology && submitted ? 'mySelect input-danger' : 'mySelect'
                                        }
                                        placeholder="Technology"
                                    >
                                        {technologyList.map((option, index) => {
                                            return (
                                                <option key={index} value={option.id}>
                                                    {option.tag}
                                                </option>
                                            );
                                        })}
                                    </Field>
                                </div>

                                <div className="col-12 pt-2">
                                    <label>Status</label>
                                    <Field
                                        as="select"
                                        name="status"
                                        className={errors.status && submitted ? 'mySelect input-danger' : 'mySelect'}
                                        placeholder="Component status"
                                    >
                                        {componentStatusFilter.map((option, index) => {
                                            return (
                                                <option key={index} value={option.value}>
                                                    {option.label}
                                                </option>
                                            );
                                        })}
                                    </Field>
                                </div>

                                <div className="col-12 pt-2">
                                    <label>Assignee</label>
                                    <AutoComplete
                                        errors={get(errors, `assignee`, false) && submitted}
                                        onChange={(e) => {
                                            setFieldTouched(`assignee`, true);
                                            setFieldValue(`assignee`, e);
                                        }}
                                        defaultValue={values.assignee ? values.assignee : values.assignee || ''}
                                    />
                                </div>

                                <div className="col-12 pt-2">
                                    <label>Start Date</label>
                                    <Field
                                        disabled={props.edit}
                                        name="startDate"
                                        type="date"
                                        className={errors.startDate && submitted ? 'input-danger' : ''}
                                    />
                                </div>

                                <div className="col-12 pt-2">
                                    <label>NPM Package URL</label>
                                    <Field
                                        name="npmUrl"
                                        placeholder="https://"
                                        className={errors.npmUrl && submitted ? 'input-danger' : ''}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Repository URL</label>
                                    <Field
                                        name="repoUrl"
                                        placeholder="https://"
                                        className={errors.repoUrl && submitted ? 'input-danger' : ''}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Documentation URL</label>
                                    <Field
                                        name="documentationUrl"
                                        placeholder="https://"
                                        className={errors.documentationUrl && submitted ? 'input-danger' : ''}
                                    />
                                </div>
                                {!props.edit ? (
                                    <div className="col-12 pt-2">
                                        <label>Notes</label>
                                        <Field
                                            component="textarea"
                                            name="notes"
                                            placeholder="Enter notes"
                                            className={errors.notes && submitted ? 'input-danger' : ''}
                                        />
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </Form>
                )}
            </Formik>
        </React.Fragment>
    );
};

export default ManageComponent;

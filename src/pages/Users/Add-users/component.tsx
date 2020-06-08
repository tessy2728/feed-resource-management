import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import { makeStyles } from '@material-ui/core';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addUserfuntion, editUserfuntion, listUserfuntion } from '../../../slices/addUserSlice';
import { DesignationFilter } from '../../../core/utils/selectFilter';

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        maxWidth: 'none',
        padding: '10px 0 50px 0',
    },
}));

const ValidationSchema = Yup.object().shape({
    fullName: Yup.string().min(2, 'Too Short!').max(25, 'Too Long!').required('Required'),
    email: Yup.string().email().min(2, 'Too Short!').max(25, 'Too Long!').required('Required'),
    qbId: Yup.number().positive().integer().min(1, 'Invalid min.').max(10000, 'Invalid mx.').required('Required'),
    designation: Yup.string().min(2, 'Too Short!').max(25, 'Too Long!').required('Required'),
});

const availableSelection = ['admin', 'manager', 'user'];

const UsersList = (props) => {
    const formRef = useRef() as any;
    const dispatch = useDispatch();
    const [submitted, setSubmitted] = useState(false);

    let initialValues = {
        fullName: '',
        email: '',
        qbId: '',
        designation: 'Engineer',
        role: '3',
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
        initialValues = { ...props.initialState };
        const index = availableSelection.findIndex((item) => item === props.initialState.role) + 1;
        initialValues.role = index.toString();
    }

    const checkValidation = async (form) => {
        const res = await form.validateForm();
        if (Object.keys(res).length > 0) {
            props.submitError();
        } else {
            form.handleSubmit();
        }
    };

    const onSubmit = (values, { resetForm }) => {
        resetForm();
        if (props.edit) {
            const editValues = parseEditData(values);
            dispatch(editUserfuntion('/user/' + props.initialState.id, editValues));
        } else {
            parseData(values);
            dispatch(addUserfuntion('/user', values));
        }

        props.toggleDialogBox(false);
    };

    const parseData = (values) => {
        values.role = [availableSelection[values.role - 1]];
    };

    const parseEditData = (values) => {
        const index = availableSelection.findIndex((item) => item === props.initialState.role) + 1;
        if (values.role === index.toString()) {
        } else {
            values.newRole = [availableSelection[values.role - 1]];
            values.removeRole = [availableSelection[index - 1]];
        }
        const { id, qbId, email, roleName, role, ...data } = values;
        return data;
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
                {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue }) => (
                    <Form>
                        <div className="modal-body-content">
                            <div className="row">
                                <div className="col-12">
                                    <label>Name</label>
                                    <Field
                                        name="fullName"
                                        placeholder="Name"
                                        className={errors.fullName && submitted ? 'input-danger' : 'as'}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Email</label>
                                    <Field
                                        name="email"
                                        placeholder="name@qburst.com"
                                        className={errors.email && submitted ? 'input-danger' : ''}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Employee Id</label>
                                    <Field
                                        name="qbId"
                                        placeholder="Id"
                                        onChange={(e) => {
                                            const re = /^[0-9\b]+$/;
                                            if (re.test(e.target.value)) {
                                                handleChange(e);
                                            }
                                        }}
                                        className={errors.qbId && submitted ? 'input-danger' : ''}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Designation</label>
                                    {/* <Field
                                        name="designation"
                                        placeholder="Designation"
                                        className={errors.designation && submitted ? 'input-danger' : ''}
                                    /> */}
                                    <Field
                                        as="select"
                                        name="designation"
                                        className="mySelect"
                                        placeholder="Designation"
                                    >
                                        {DesignationFilter.map((option, index) => {
                                            return (
                                                <option key={index} value={option.value}>
                                                    {option.value}
                                                </option>
                                            );
                                        })}
                                    </Field>
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Role</label>
                                    <Field as="select" name="role" className="mySelect" placeholder="Select Role">
                                        <option value="1">Admin</option>
                                        <option value="2">Manager</option>
                                        <option value="3">User</option>
                                    </Field>
                                </div>
                            </div>
                        </div>
                    </Form>
                )}
            </Formik>
        </React.Fragment>
    );
};

export default UsersList;

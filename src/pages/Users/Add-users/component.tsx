import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import { makeStyles } from '@material-ui/core';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addUserfuntion, editUserfuntion } from '../../../slices/addUserSlice';

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        maxWidth: 'none',
        padding: '10px 0 50px 0',
    },
}));

const ValidationSchema = Yup.object().shape({
        fullName: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
        email: Yup.string().email().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
        qbId: Yup.number().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
        designation: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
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
        designation: '',
        role: '1',
    }

    useEffect(() => {
        if (props.submitted) {
            if (formRef.current) {
                setSubmitted(true);

                formRef.current.handleSubmit();
                debugger
            }
            //  handleSubmit();
        }

    }, [props.submitted, props.initialState]);


    
    if (props.edit) {
        initialValues = props.initialState;
    }




    const onSubmit = async (values, { setSubmitting, resetForm }) => {
        console.log('submitted');
        resetForm();
        if (props.edit) {
            const editValues = parseEditData(values);
            dispatch(editUserfuntion('/user/' + props.initialState.id, editValues));
        } else {
            parseData(values);
            // dispatch(addUserfuntion('/user', values));
        }
        setSubmitting(false);
        props.toggleDialogBox(false);
    };

    const parseData = (values) => {
        values.role = [availableSelection[values.role - 1]]
    };

    const parseEditData = (values) => {
        if (values.role === props.initialState.role) {
            values.role = [availableSelection[values.role - 1]]
        } else {
            values.newRole = [availableSelection[values.role - 1]];
            if (props.initialState.role) {
                values.removeRole = [availableSelection[props.initialState.role - 1]];
            }
        }
        const { id, qbId, email, role, ...data } = values;
        return data;
    };

    return (
        <React.Fragment>
            <Formik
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
                                        placeholder="Email"
                                        className={errors.email && submitted ? 'input-danger' : ''}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>QbId</label>
                                    <Field
                                        name="qbId"
                                        placeholder="Id"
                                        onChange={e => {
                                            const re = /^[0-9\b]+$/;
                                            if (re.test(e.target.value)) {
                                                handleChange(e)
                                             }
                                        }}
                                        className={errors.qbId && submitted ? 'input-danger' : ''}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Designation</label>
                                    <Field
                                        name="designation"
                                        placeholder="Designation"
                                        className={errors.designation && submitted ? 'input-danger' : ''}
                                    />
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

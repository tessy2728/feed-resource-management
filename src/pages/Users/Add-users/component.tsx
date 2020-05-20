import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import { makeStyles } from '@material-ui/core';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addUserfuntion } from '../../../slices/addUserSlice';

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        maxWidth: 'none',
        padding: '10px 0 50px 0',
    },
}));

const ValidationSchema = Yup.object().shape({
    users: Yup.object().shape({
        name: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
        email: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
        qbId: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
        designation: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
    }),
});

const curSelection = ['admin'];
const availableSelection = ['admin', 'manager', 'user'];

const UsersList = (props) => {
    const classes = useStyles();
    const formRef = useRef() as any;
    const dispatch = useDispatch();
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        if (props.submitted) {
            if (formRef.current) {
                // setSubmitted(true);

                formRef.current.handleSubmit();
            }
            //  handleSubmit();
        }
    }, [props.submitted]);

    const onSubmit = async (values, { setSubmitting, resetForm }) => {
        console.log('submitted');
        resetForm();
        parseData(values);
        // dispatch(addUserfuntion('/user', values));
        setSubmitting(false);
        props.toggleDialogBox(false);
    };

    const parseData = (values) => {
        const availableSelection = ['admin', 'manager', 'user'];
        values.role = [availableSelection[values.role - 1]]
    };

    return (
        <React.Fragment>
            <Formik
                innerRef={formRef}
                initialValues={{
                    fullName: '',
                    email: '',
                    qbId: '',
                    designation: '',
                    role: '1',
                }}
                // validationSchema={ValidationSchema}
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
                                        className={errors.fullName && submitted ? 'input-danger' : ''}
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
                                        // onChange={(e) => {
                                        //     handleChange(e)
                                        //     handleInputChange(e)}}
                                        // onChange={parseAndHandleChange(stringToNumberConverter,handleChange)}
                                        placeholder="Id"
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
                                        <option value="admin">Admin</option>
                                        <option value="manager">Manager</option>
                                        <option value="user">User</option>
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

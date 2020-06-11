import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field } from 'formik';
import { makeStyles } from '@material-ui/core';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import AutoCompleteProject from '../../components/AutoCompleteProjects/component';
import { addUserToProject } from '../../slices/addUserSlice';

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        maxWidth: 'none',
        padding: '10px 0 50px 0',
    },
}));

const ValidationSchema = Yup.object().shape({
    projectName: Yup.string().min(2, 'Too Short!').max(100, 'Too Long!').required('Required'),
    userType: Yup.string().required('Type Required'),
});

const UserProject = (props) => {
    const formRef = useRef() as any;
    const dispatch = useDispatch();
    const [submitted, setSubmitted] = useState(false);
    const [initialValues, setInitialValues] = useState({
        projectName: '',
        userType: 'billable',
        userId: '',
    });

    useEffect(() => {
        if (props.submitted) {
            if (formRef.current) {
                setSubmitted(true);
                checkValidation(formRef.current);
            }
        }
    }, [props.submitted]);

    useEffect(() => {
        if (props.edit && props.initialState.id) {
            setInitialValues({ ...initialValues, userId: props.initialState.id });
        }
    }, [props.initialState]);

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
        const data = parseData(values);
        dispatch(addUserToProject('project/' + values.projectName + '/user', data));
        props.toggleDialogBox(false);
    };

    const parseData = (values) => {
        const { projectName, ...data } = values;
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
                {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    isSubmitting,
                    setFieldValue,
                    setFieldTouched,
                }) => (
                    <Form>
                        <div className="modal-body-content">
                            <div className="row">
                                <div className="col-12">
                                    <label>Project</label>
                                    <AutoCompleteProject
                                        errors={errors.projectName && submitted}
                                        onChange={(e) => {
                                            setFieldTouched(`projectName`, true);
                                            setFieldValue(`projectName`, e);
                                        }}
                                    ></AutoCompleteProject>
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Billable{errors.userType}</label>
                                    <Field
                                        as="select"
                                        className={errors.userType && submitted ? 'input-danger mySelect' : 'mySelect'}
                                        placeholder="Billable"
                                        name={values.userType}
                                    >
                                        <option value="billable">Yes</option>
                                        <option value="nonBillable">No</option>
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

export default UserProject;

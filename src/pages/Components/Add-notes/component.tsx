import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addNotesToComponent } from '../../../slices/addComponentSlice';

interface AddNotesProps {
    submitted: boolean;
    initialState: any;
    submitError: any;
    toggleDialogBox: Function;
}

const ValidationSchema = Yup.object().shape({
    notes: Yup.string().max(250, 'Too Long!').required('Required'),
});

const AddNotes = (props: AddNotesProps) => {
    const formRef = useRef() as any;
    const dispatch = useDispatch();
    const [submitted, setSubmitted] = useState(false);
    const [initialValues, setInitialValues] = useState({
        id: '',
        notes: '',
    });

    const checkValidation = async (form) => {
        const res = await form.validateForm();
        if (Object.keys(res).length > 0) {
            props.submitError();
        } else {
            form.handleSubmit();
        }
    };

    const parseData = (values) => {
        const { notes } = values;
        return { notes: [notes] };
    };

    const onSubmit = (values, { resetForm }) => {
        resetForm();
        const data = parseData(values);
        dispatch(addNotesToComponent('component/' + initialValues.id + '/note', data));
        props.toggleDialogBox(false);
    };

    useEffect(() => {
        if (props.submitted) {
            if (formRef.current) {
                setSubmitted(true);
                checkValidation(formRef.current);
            }
        }
    }, [props.submitted]);

    useEffect(() => {
        if (props.initialState.id) {
            setInitialValues({ ...initialValues, id: props.initialState.id });
        }
    }, [props.initialState]);

    return (
        <React.Fragment>
            <Formik
                enableReinitialize={true}
                innerRef={formRef}
                initialValues={initialValues}
                validationSchema={ValidationSchema}
                onSubmit={onSubmit}
            >
                {({ errors }) => (
                    <Form>
                        <div className="modal-body-content col-12">
                            <Field
                                component="textarea"
                                name="notes"
                                placeholder="Enter notes"
                                className={errors.notes && submitted ? 'input-danger' : ''}
                                style={{ height: 150 }}
                            />
                            <div className="error-message">{errors.notes ? `* ${errors.notes}` : ''}</div>
                        </div>
                    </Form>
                )}
            </Formik>
        </React.Fragment>
    );
};

export default AddNotes;

import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import { makeStyles } from '@material-ui/core';
import HighlightOffRoundedIcon from '@material-ui/icons/HighlightOffRounded';
import * as Yup from 'yup';
import AutoComplete from '../../../components/AutoComplete/Component';
import { useDispatch } from 'react-redux';
import { addProjectfuntion, listProject } from '../../../slices/addProjectSlice';

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        maxWidth: 'none',
        padding: '10px 0 50px 0',
    },
    btn_add: {
        backgroundColor: '#61DAFB',
        borderRadius: '5px',
        color: 'black',
        fontSize: '1rem',
        minWidth: '10rem',
        fontWeight: 500,
        margin: '0',
        padding: '10px 22px',
        border: 'none'
    },
    btn_remove: {
        padding: '0',
        background: 'none',
        borderRadius: '50%',
    },
    removeIcon: {
        fontSize: '2rem',
        color: 'black',
        fill: 'black',
    },
}));

const ValidationSchema = Yup.object().shape({
    projectName: Yup.string().trim().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
    projectType: Yup.string().required('Type Required'),
    resources: Yup.array().of(
        Yup.object().shape({
            userId: Yup.string().required('User Id Required'),
            userType: Yup.string().required('Type Required'),
        }),
    ),
});

const FriendList = (props) => {
    const classes = useStyles();
    const dispatch = useDispatch();
    const formRef = useRef() as any;
    const [selectedType, setSelectedType] = useState('');
    const [buttonClicked, setButtonClicked] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSelectChange = (e) => {
        if (e.target.value === 'TM') {
            setSelectedType('TM');
        } else if (e.target.value === 'FC') {
            setSelectedType('FC');
        }
    };

    useEffect(() => {
        if (props.submitted) {
            if (formRef.current) {
                setSubmitted(true);
                checkValidation(formRef.current);
            }
            //  handleSubmit();
        }
    }, [props.submitted]);

    const checkValidation = async (form) => {
        const res = await form.validateForm();
        if (Object.keys(res).length > 0) {
            props.submitError();
        } else {
            form.handleSubmit();
        }
    };

    const onSubmit = (values) => {
        const data = parseData(values);
        dispatch(addProjectfuntion(data));
        props.toggleDialogBox(false);
    };

    const parseData = (values) => {
        if (values.resources.length > 0) {
            return values;
        } else {
            const { resources, ...data } = values;
            return data;
        }
    };

    return (
        <React.Fragment>
            <Formik
                innerRef={formRef}
                initialValues={{
                    projectName: '',
                    projectType: '',
                    resources: [],
                }}
                onSubmit={onSubmit}
                validationSchema={ValidationSchema}
            >
                {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue }) => (
                    <Form>
                        <FieldArray
                            name="resources"
                            render={(arrayHelpers) => {
                                return (
                                    <div className="modal-body-content">
                                        <div className="row">
                                            <div className="col-6 col-xs-12">
                                                <label>Name</label>
                                            </div>
                                            <div className="col-3 col-xs-12">
                                                <label>Type</label>
                                            </div>
                                            {/* <div className="col-2 col-xs-12">
                                                    <label>Currency</label>
                                                </div> */}
                                        </div>
                                        <div className="row">
                                            <div className="col-6 col-xs-12">
                                                <Field
                                                    type="text"
                                                    placeholder="Name"
                                                    name="projectName"
                                                    className={errors.projectName && submitted ? 'input-danger' : ''}
                                                />
                                            </div>
                                            <div className="col-3 col-xs-12">
                                                <Field
                                                    as="select"
                                                    className={errors.projectType && submitted ? 'input-danger mySelect' : 'mySelect'}
                                                    placeholder="Select Type"
                                                    value={values.projectType}
                                                    onChange={(e) => {
                                                        handleChange(e);
                                                        handleSelectChange(e);
                                                    }}
                                                    name="projectType"
                                                >
                                                    <option value="" disabled>
                                                        Select type
                                                    </option>
                                                    <option value="TM">Time & Material</option>
                                                    <option value="FC">Fixed Cost</option>
                                                </Field>
                                            </div>
                                            {/* <div className="col-2 col-xs-12">
                                                    <select
                                                        className="mySelect"
                                                        placeholder="Currency"
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        name="currency"
                                                    >
                                                        <option value="1">$</option>
                                                        <option value="2">INR</option>
                                                    </select>
                                                </div> */}
                                            <div className="col-3">
                                                <div>
                                                    <button
                                                        type="button"
                                                        disabled={selectedType !== 'TM'}
                                                        className={classes.btn_add + ' btn_add'}
                                                        onClick={() => {
                                                            arrayHelpers.push({
                                                                userId: '',
                                                                userType: 'billable',
                                                            });
                                                            setButtonClicked(true);
                                                        }}
                                                    >
                                                        Add Employees
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            {values.resources &&
                                            values.resources.length > 0 &&
                                            buttonClicked &&
                                            selectedType === 'TM' ? (
                                                values.resources.map((_emp, index) => {
                                                    return (
                                                        <div key={index}>
                                                            <div className="row pt-3">
                                                                <div className="col-6 col-xs-12">
                                                                    <label>Employee Name</label>
                                                                </div>
                                                                <div className="col-3 col-xs-12">
                                                                    <label>Billable</label>
                                                                </div>
                                                            </div>
                                                            <div className="row">
                                                                <div className="col-6 col-xs-12">
                                                                    <AutoComplete
                                                                        onChange={(e) => {
                                                                            setFieldValue(
                                                                                `resources[${index}].userId`,
                                                                                e,
                                                                            );
                                                                        }}
                                                                        className={
                                                                            `errors.resources[${index}].userId` &&
                                                                            submitted
                                                                                ? 'input-danger'
                                                                                : ''
                                                                        }
                                                                    ></AutoComplete>
                                                                </div>
                                                                <div className="col-3">
                                                                    <Field
                                                                        as="select"
                                                                        className={
                                                                            `errors.resources[${index}].userType` &&
                                                                            submitted
                                                                                ? 'input-danger mySelect'
                                                                                : 'mySelect'
                                                                        }
                                                                        placeholder="Billable"
                                                                        name={`resources[${index}].userType`}
                                                                    >
                                                                        <option value="billable">Yes</option>
                                                                        <option value="nonbillable">No</option>
                                                                    </Field>
                                                                </div>
                                                                <div className="col-3">
                                                                    <div className="">
                                                                        <button
                                                                            type="button"
                                                                            className={classes.btn_remove + ' btn'}
                                                                            onClick={() => arrayHelpers.remove(index)}
                                                                        >
                                                                            <HighlightOffRoundedIcon
                                                                                className={classes.removeIcon}
                                                                            ></HighlightOffRoundedIcon>
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })
                                            ) : (
                                                <div></div>
                                            )}
                                        </div>
                                    </div>
                                );
                            }}
                        />
                    </Form>
                )}
            </Formik>
        </React.Fragment>
    );
};

export default FriendList;

import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import { makeStyles } from '@material-ui/core';
import HighlightOffRoundedIcon from '@material-ui/icons/HighlightOffRounded';
import DateFnsUtils from '@date-io/date-fns';
import { MuiPickersUtilsProvider, KeyboardTimePicker, KeyboardDatePicker } from '@material-ui/pickers';
import * as Yup from 'yup';

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        maxWidth: 'none',
        padding: '10px 0 50px 0',
    },
    btn_add: {
        backgroundColor: '#33c2f8',
        borderRadius: '5px',
        color: 'black',
        fontSize: '1rem',
        minWidth: '10rem',
        fontWeight: 500,
        margin: '0',
        padding: '10px 22px',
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
    projects:
        Yup.object().shape({
            name: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
            employees: Yup.array().of(
                Yup.object().shape({
                    empName: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
                    rate: Yup.number().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
                }),
            ),
            milestones: Yup.array().of(
                Yup.object().shape({
                    empName: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
                    amount: Yup.number().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
                }),
            ),
        }),
});

const FriendList = (props) => {
    const classes = useStyles();
    const formRef = useRef() as any;
    const [selectedType, setSelectedType] = useState('');

    const handleSelectChange = (e) => {
        if (e.target.value === '1') {
            setSelectedType('TM');
        } else if (e.target.value === '2') {
            setSelectedType('FC');
        }
    };

    const handleDateChange = (date: Date | null) => {
        // setSelectedDate(date);
    };

    useEffect(() => {
        if (props.submitted) {
            if (formRef.current) {
                formRef.current.handleSubmit();
            }
            //  handleSubmit();
        }
    }, [props.submitted]);

    const onSubmit = async (values, { setSubmitting, resetForm }) => {
        console.log('submitted');
        resetForm();
        setSubmitting(false);
    };

    return (
        <React.Fragment>
            <Formik
                innerRef={formRef}
                initialValues={{
                    projects: {
                        name: '',
                        type: '',
                        currency: '$',
                        employees: [
                            {
                                empName: '',
                                billable: '',
                                rate: '',
                            },
                        ],
                        milestones: [
                            {
                                milestoneName: '',
                                endDate: '',
                                amount: '',
                            },
                        ],
                    },
                }}
                validationSchema={ValidationSchema}
                onSubmit={ onSubmit }
            >
                {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue }) => (
                    <MuiPickersUtilsProvider utils={DateFnsUtils}>
                        <Form>
                            <FieldArray
                                name="projects.employees"
                                render={(arrayHelpers) => {
                                    const projects = values.projects;
                                    return (
                                        <div className="modal-body-content">
                                            <div className="row">
                                                <div className="col-4 col-xs-12">
                                                    <label>Name</label>
                                                </div>
                                                <div className="col-3 col-xs-12">
                                                    <label>Type</label>
                                                </div>
                                                <div className="col-2 col-xs-12">
                                                    <label>Currency</label>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-4 col-xs-12">
                                                    <input
                                                        className=""
                                                        type="text"
                                                        placeholder="Name"
                                                        onChange={(e) => handleChange(e)}
                                                        onBlur={handleBlur}
                                                        value={projects.name}
                                                        name="projects.name"
                                                    />
                                                </div>
                                                <div className="col-3 col-xs-12">
                                                    <Field
                                                        as="select"
                                                        className="mySelect"
                                                        placeholder="Select Type"
                                                        value={projects.type}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                            handleSelectChange(e);
                                                        }}
                                                        name="projects.type"
                                                    >
                                                        <option value="" disabled>
                                                            Select type
                                                        </option>
                                                        <option value="1">Time & Material</option>
                                                        <option value="2">Fixed Cost</option>
                                                    </Field>
                                                </div>
                                                <div className="col-2 col-xs-12">
                                                    <select
                                                        className="mySelect"
                                                        placeholder="Currency"
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        name="projects.currency"
                                                    >
                                                        <option value="1">$</option>
                                                        <option value="2">INR</option>
                                                    </select>
                                                </div>
                                                <div className="col-3">
                                                    <div>
                                                        <button
                                                            type="button"
                                                            className={classes.btn_add + ' btn '}
                                                            onClick={() =>
                                                                arrayHelpers.push({
                                                                    empName: '',
                                                                    billable: '',
                                                                    rate: '',
                                                                })
                                                            }
                                                        >
                                                            Add Employees
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                {projects.employees &&
                                                projects.employees.length > 0 &&
                                                selectedType === 'TM' ? (
                                                    projects.employees.map((_emp, index) => {
                                                        return (
                                                            <div key={index}>
                                                                <div className="row pt-3">
                                                                    <div className="col-4 col-xs-12">
                                                                        <label>Employee Name</label>
                                                                    </div>
                                                                    <div className="col-3 col-xs-12">
                                                                        <label>Billable</label>
                                                                    </div>
                                                                    <div className="col-2 col-xs-12">
                                                                        <label>Rate/Hr</label>
                                                                    </div>
                                                                </div>
                                                                <div className="row">
                                                                    <div className="col-4 col-xs-12">
                                                                        <Field
                                                                            className=""
                                                                            type="text"
                                                                            placeholder="Name"
                                                                            name={`projects.employees[${index}].empName`}
                                                                        />
                                                                    </div>
                                                                    <div className="col-3">
                                                                        <select
                                                                            className="mySelect"
                                                                            placeholder="Currency"
                                                                            onChange={handleChange}
                                                                            onBlur={handleBlur}
                                                                            name={`projects.employees[${index}].currency`}
                                                                        >
                                                                            <option value="1">Yes</option>
                                                                            <option value="2">No</option>
                                                                        </select>
                                                                    </div>
                                                                    <div className="col-2">
                                                                        <Field
                                                                            className=""
                                                                            type="text"
                                                                            placeholder="Rate/Hr"
                                                                            name={`projects.employees[${index}].rate`}
                                                                        />
                                                                    </div>
                                                                    <div className="col-2">
                                                                        <div className="">
                                                                            <button
                                                                                type="button"
                                                                                className={classes.btn_remove + ' btn'}
                                                                                onClick={() =>
                                                                                    arrayHelpers.remove(index)
                                                                                }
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
                                            <div>
                                                {projects.milestones &&
                                                projects.milestones.length > 0 &&
                                                selectedType === 'FC' ? (
                                                    projects.milestones.map((milestone, index) => {
                                                        return (
                                                            <div key={index}>
                                                                <div className="row pt-3">
                                                                    <div className="col-4 col-xs-12">
                                                                        <label>Milestone Name</label>
                                                                    </div>
                                                                    <div className="col-3 col-xs-12">
                                                                        <label>End Date</label>
                                                                    </div>
                                                                    <div className="col-2 col-xs-12">
                                                                        <label>Amount</label>
                                                                    </div>
                                                                </div>
                                                                <div className="row">
                                                                    <div className="col-4 col-xs-12">
                                                                        <Field
                                                                            className=""
                                                                            type="text"
                                                                            placeholder="Name"
                                                                            onChange={handleChange}
                                                                            onBlur={handleBlur}
                                                                            name={`projects.milestones[${index}].milestoneName`}
                                                                        />
                                                                    </div>
                                                                    <div className="col-3">
                                                                        <KeyboardDatePicker
                                                                            margin="normal"
                                                                            id="date-picker-dialog"
                                                                            label="Date picker dialog"
                                                                            format="MM/dd/yyyy"
                                                                            value={`projects.milestones[${index}].endDate`}
                                                                            onChange={handleDateChange}
                                                                            KeyboardButtonProps={{
                                                                                'aria-label': 'change date',
                                                                            }}
                                                                        />
                                                                    </div>
                                                                    <div className="col-2">
                                                                        <input
                                                                            className=""
                                                                            type="text"
                                                                            placeholder="Amount"
                                                                            onChange={handleChange}
                                                                            onBlur={handleBlur}
                                                                            value={''}
                                                                            name={''}
                                                                        />
                                                                    </div>
                                                                    <div className="col-2">
                                                                        <div className="">
                                                                            <button
                                                                                type="button"
                                                                                className={classes.btn_remove + ' btn'}
                                                                                onClick={() =>
                                                                                    arrayHelpers.remove(index)
                                                                                }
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
                    </MuiPickersUtilsProvider>
                )}
            </Formik>
        </React.Fragment>
    );
};

export default FriendList;

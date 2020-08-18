import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import { makeStyles } from '@material-ui/core';
import HighlightOffRoundedIcon from '@material-ui/icons/HighlightOffRounded';
import * as Yup from 'yup';
import AutoComplete from '../../../components/AutoComplete/Component';
import AutoCompleteChip from '../../../components/AutoCompleteTags/component';
import { useDispatch } from 'react-redux';
import { addProjectfuntion, editProject } from '../../../slices/addProjectSlice';
import Dialog from '../../../components/Popup/Popup';
import get from 'lodash/get';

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
        minWidth: '8rem',
        fontWeight: 500,
        margin: '0',
        padding: '10px 22px',
        border: 'none',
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
    projectStatus: Yup.string().required('Type Required'),
    details: Yup.string().required('Details Required'),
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
    const [selectedStatus, setSelectedStatus] = useState('active');
    const [buttonClicked, setButtonClicked] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [tag, setTag]: any = useState([]);
    const [existingTag, setExistingTag]: any = useState([]);
    const [initialValues, setInitialValues] = useState({
        projectName: '',
        projectType: 'TM',
        projectStatus: 'active',
        details: '',
        technology: [],
        resources: [] as any,
    });
    const [removeResource, setRemoveResources]: any = useState([]);
    const [newResource, setnewResource]: any = useState([]);
    const [editResource, seteditResource]: any = useState([]);
    const [removeTag, setRemoveTag]: any = useState([]);
    const [open, setOpen] = useState(false);
    const [valueToBeDeleted, setValueToBeDeleted] = useState({});
    useEffect(() => {
        if (props.submitted) {
            if (formRef.current) {
                setSubmitted(true);
                checkValidation(formRef.current);
            }
            //  handleSubmit();
        }
    }, [props.submitted]);

    useEffect(() => {
        if (props.edit && props.initialState.id) {
            setEdit(true);
            setInitialValues(props.initialState);
            if (props.initialState.projectStatus) {
                setSelectedStatus(props.initialState.projectStatus);
            }
        }
    }, [props.initialState]);

    const addRemoved = (item: any) => {
        if (item.id) {
            setRemoveResources([...removeResource, item.userId]);
        }
    };
    const submit = () => {
        togglePopup(false);
        addRemoved(valueToBeDeleted);
    };
    const togglePopup = (value) => {
        setOpen(value);
    };

    const handleSelectChange = (e) => {
        if (e.target.value === 'TM') {
            setSelectedType('TM');
        } else if (e.target.value === 'FC') {
            setSelectedType('FC');
        }
    };

    const handleSelectStatusChange = (e) => {
        if (e.target.value === 'active') {
            setSelectedStatus('active');
        } else if (e.target.value === 'upcoming') {
            setSelectedStatus('upcoming');
        }
    };

    const checkValidation = async (form) => {
        const res = await form.validateForm();
        if (Object.keys(res).length > 0) {
            props.submitError();
        } else {
            createUpdatedArray(form);
            createTagsArray(form, props.edit);
            form.handleSubmit();
        }
    };

    const onSubmit = (values) => {
        if (props.edit) {
            const data = parseEditData(values);
            dispatch(editProject('project/' + values.id, data));
        } else {
            const data = parseData(values);
            dispatch(addProjectfuntion(data));
        }
        props.toggleDialogBox(false);
    };

    const parseData = (values) => {
        if (tag.length) {
            values.tag = tag;
        }
        if (existingTag.length) {
            values.existingTag = existingTag;
        }
        if (values.resources.length > 0) {
            values.resources = values.resources.map(({ userDetails, ...item }) => item);
        }
        const { technology, ...data } = values;
        return data;
    };

    const parseEditData = (values) => {
        if (tag.length) {
            values.tag = tag;
        }
        if (existingTag.length) {
            values.existingTag = existingTag;
        }
        if (removeTag.length) {
            values.removeTag = removeTag;
        }
        if (removeResource.length) {
            values.removeResource = removeResource;
        }
        if (newResource.length) {
            values.newResource = newResource;
            values.newResource = values.newResource.map(({ userDetails, ...item }) => item);
        }
        if (editResource.length) {
            values.editResource = editResource;
        }
        if (selectedStatus) {
            values.projectStatus = selectedStatus;
        }
        const { resources, createdAt, createdBy, id, isActive, technology, updatedAt, ...data } = values;
        return data;
    };

    const createUpdatedArray = (values) => {
        if (values.touched.resources && values.touched.resources.length) {
            values.touched.resources.map((item, ind) => {
                if (item && item.userType) {
                    if (values.values.resources[ind].id) {
                        const { userName, ...data } = values.values.resources[ind];
                        seteditResource([...editResource, data]);
                    }
                }
            });
        }
        if (values.values.resources && values.values.resources.length) {
            let newArray: any = [];
            values.values.resources.map((item, ind) => {
                if (!item.id) {
                    newArray.push(values.values.resources[ind]);
                    // setnewResource([...newResource, values.values.resources[ind]]);
                    // setnewResource(newResource => [...newResource, values.values.resources[ind]]);
                }
            });
            setnewResource(newArray);
        }
    };

    const createTagsArray = (form, edit = false) => {
        const tagValues: any = [];
        const existingTagValues: any = [];
        if (form.values.technology && form.values.technology.length) {
            form.values.technology.map((tagItem) => {
                if (edit) {
                    if (tagItem.isActive) {
                        if (tagItem.id) {
                            const { createdAt, isActive, ...data } = tagItem;
                            tagValues.push(data.tag);
                            existingTagValues.push({ id: data.id, tag: data.tag });
                        } else {
                            tagValues.push(tagItem);
                        }
                    }
                } else {
                    if (tagItem.id) {
                        const { createdAt, isActive, ...data } = tagItem;
                        tagValues.push(data.tag);
                        existingTagValues.push({ id: data.id, tag: data.tag });
                    } else {
                        tagValues.push(tagItem);
                    }
                }
            });
            setTag(tagValues);
            setExistingTag(existingTagValues);
        }
    };

    return (
        <React.Fragment>
            <Formik
                enableReinitialize={true}
                innerRef={formRef}
                initialValues={initialValues}
                onSubmit={onSubmit}
                validationSchema={ValidationSchema}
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
                        <fieldset className={props.view ? 'form-disabled' : ''}>
                            <FieldArray
                                name="resources"
                                render={(arrayHelpers) => {
                                    return (
                                        <div className="modal-body-content">
                                            <div className="row">
                                                <div className="col-5 col-xs-12">
                                                    <label>Name</label>
                                                </div>
                                                <div className="col-3 col-xs-12">
                                                    <label>Type</label>
                                                </div>
                                                <div className="col-2 col-xs-12">
                                                    <label>Status</label>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-5 col-xs-12">
                                                    <Field
                                                        type="text"
                                                        placeholder="Name"
                                                        name="projectName"
                                                        className={
                                                            errors.projectName && submitted ? 'input-danger' : ''
                                                        }
                                                    />
                                                </div>
                                                <div className="col-3 col-xs-12">
                                                    <Field
                                                        disabled={props.edit}
                                                        as="select"
                                                        className={
                                                            errors.projectType && submitted
                                                                ? 'input-danger mySelect'
                                                                : 'mySelect'
                                                        }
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
                                                <div className="col-2 col-xs-12">
                                                    <Field
                                                        as="select"
                                                        className={
                                                            errors.projectStatus && submitted
                                                                ? 'input-danger mySelect'
                                                                : 'mySelect'
                                                        }
                                                        placeholder="Select Status"
                                                        value={values.projectStatus}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                            handleSelectStatusChange(e);
                                                        }}
                                                        name="projectStatus"
                                                    >
                                                        <option value="" disabled>
                                                            Select Status
                                                        </option>
                                                        <option value="active">Active</option>
                                                        <option value="upcoming">Upcoming</option>
                                                    </Field>
                                                </div>
                                                <div className="col-2.5">
                                                    <div>
                                                        <button
                                                            type="button"
                                                            className={classes.btn_add + ' btn_add'}
                                                            onClick={() => {
                                                                if (selectedStatus === 'active') {
                                                                    arrayHelpers.unshift({
                                                                        userId: '',
                                                                        userType: 'billable',
                                                                    });
                                                                } else {
                                                                    arrayHelpers.unshift({
                                                                        userId: '',
                                                                        userType: 'booked',
                                                                    });
                                                                }

                                                                setButtonClicked(true);
                                                            }}
                                                        >
                                                            Add Employee
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-12">
                                                    <label>Description</label>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-12">
                                                    <Field
                                                        component="textarea"
                                                        placeholder="Enter Description"
                                                        name="details"
                                                        className={errors.details && submitted ? 'input-danger' : ''}
                                                    />
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-12">
                                                    <label>Technologies</label>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-12">
                                                    <AutoCompleteChip
                                                        onChange={(e) => {
                                                            setFieldTouched(`technology`, true);
                                                            setFieldValue(`technology`, e);
                                                        }}
                                                        onDelete={(id) => setRemoveTag([...removeTag, id])}
                                                        value={values.technology || []}
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                {values.resources &&
                                                values.resources.length > 0 &&
                                                (buttonClicked || edit) ? (
                                                    values.resources.map((_emp: any, index) => {
                                                        return (
                                                            <div key={`${_emp.userId} ${String(index)}`}>
                                                                <div className="row pt-3">
                                                                    <div className="col-6 col-xs-12">
                                                                        <label>Employee Name </label>
                                                                    </div>
                                                                    {!props.view ? (
                                                                        <div className="col-3 col-xs-12">
                                                                            <label>Billable</label>
                                                                        </div>
                                                                    ) : null}
                                                                </div>
                                                                <div className="row">
                                                                    <div
                                                                        className={
                                                                            props.edit && _emp.id
                                                                                ? 'pointer-disabled col-6'
                                                                                : 'col-6'
                                                                        }
                                                                    >
                                                                        <AutoComplete
                                                                            errors={
                                                                                get(
                                                                                    errors,
                                                                                    `resources.${index}.userId`,
                                                                                    // ['resources', index, 'userId'],
                                                                                    false,
                                                                                ) && submitted

                                                                                // errors.resources && submitted
                                                                                //     ? errors.resources
                                                                                //     : false

                                                                                // `errors.resources[${index}].userId` ?
                                                                                // (errors as any).resources[index]['userId'] : null
                                                                            }
                                                                            onChange={(e) => {
                                                                                setFieldTouched(
                                                                                    `resources[${index}].userId`,
                                                                                    true,
                                                                                );
                                                                                setFieldValue(
                                                                                    `resources[${index}].userDetails`,
                                                                                    e,
                                                                                );
                                                                                setFieldValue(
                                                                                    `resources[${index}].userId`,
                                                                                    e.id,
                                                                                );
                                                                            }}
                                                                            defaultValue={
                                                                                values.resources[index].id
                                                                                    ? values.resources[index]
                                                                                    : values.resources[index]
                                                                                          .userDetails || ''
                                                                            }
                                                                        ></AutoComplete>
                                                                    </div>
                                                                    {selectedStatus === 'active' ? (
                                                                        <div className="col-3">
                                                                            <Field
                                                                                type="hidden"
                                                                                as="select"
                                                                                className={
                                                                                    get(
                                                                                        errors,
                                                                                        `resources.${index}.userType`,
                                                                                        // ['resources', index, 'userId'],
                                                                                        false,
                                                                                    ) && submitted
                                                                                        ? 'input-danger mySelect'
                                                                                        : 'mySelect'
                                                                                }
                                                                                placeholder="Billable"
                                                                                name={`resources[${index}].userType`}
                                                                            >
                                                                                <option value="billable">Yes</option>
                                                                                <option value="nonBillable">No</option>
                                                                            </Field>
                                                                        </div>
                                                                    ) : (
                                                                        <div className="col-3">
                                                                            <Field
                                                                                type="hidden"
                                                                                as="select"
                                                                                className={
                                                                                    get(
                                                                                        errors,
                                                                                        `resources.${index}.userType`,
                                                                                        // ['resources', index, 'userId'],
                                                                                        false,
                                                                                    ) && submitted
                                                                                        ? 'input-danger mySelect'
                                                                                        : 'mySelect'
                                                                                }
                                                                                placeholder="Billable"
                                                                                name={`resources[${index}].userType`}
                                                                            >
                                                                                <option value="booked">Booking</option>
                                                                            </Field>
                                                                        </div>
                                                                    )}
                                                                    {!props.view ? (
                                                                        <div className="col-3">
                                                                            <div className="">
                                                                                <button
                                                                                    type="button"
                                                                                    className={
                                                                                        classes.btn_remove + ' btn'
                                                                                    }
                                                                                    onClick={() => {
                                                                                        addRemoved(
                                                                                            values.resources[index],
                                                                                        );
                                                                                        togglePopup(true);
                                                                                        arrayHelpers.remove(index);
                                                                                    }}
                                                                                >
                                                                                    <HighlightOffRoundedIcon
                                                                                        className={classes.removeIcon}
                                                                                    ></HighlightOffRoundedIcon>
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    ) : null}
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
                        </fieldset>
                    </Form>
                )}
            </Formik>
            {
                <Dialog
                    state={open}
                    toggleDialogBox={togglePopup}
                    heading="Delete Confirmation"
                    showSave
                    btnText="Delete"
                    handleSubmit={submit}
                    width="xs"
                >
                    Do you really want to delete the employee?
                </Dialog>
            }
        </React.Fragment>
    );
};

export default FriendList;

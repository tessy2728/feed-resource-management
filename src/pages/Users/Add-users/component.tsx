import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import { makeStyles } from '@material-ui/core';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addUserfuntion, editUserfuntion, listUserfuntion } from '../../../slices/addUserSlice';
import { DesignationFilter } from '../../../core/utils/selectFilter';
import AutoCompleteChip from '../../../components/AutoCompleteTags/component';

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
    qbId: Yup.number().positive().integer().min(1, 'Invalid min.').max(100000, 'Invalid mx.').required('Required'),
    designation: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Required'),
});

const availableSelection = ['admin', 'manager', 'user'];

const UsersList = (props) => {
    const formRef = useRef() as any;
    const dispatch = useDispatch();
    const [submitted, setSubmitted] = useState(false);
    const [removeTag, setRemoveTag]: any = useState([]);
    const [skill, setSkill]: any = useState([]);
    const [existingSkill, setExistingSkill]: any = useState([]);

    let initialValues = {
        fullName: '',
        email: '',
        qbId: '',
        technology: [],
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
            createTagsArray(form, props.edit);
            form.handleSubmit();
        }
    };

    const onSubmit = (values, { resetForm }) => {
        resetForm();
        if (props.edit) {
            const editValues = parseEditData(values);
            dispatch(editUserfuntion('/user/' + props.initialState.id, editValues));
        } else {
            const parsedData = parseData(values);
            dispatch(addUserfuntion('/user', parsedData));
        }

        props.toggleDialogBox(false);
    };

    const parseData = (values) => {
        if (skill) {
            values.skill = skill;
        }
        if (existingSkill) {
            values.existingSkill = existingSkill;
        }
        values.role = [availableSelection[values.role - 1]];
        const { technology, ...data } = values;
        return data;
    };

    const parseEditData = (values) => {
        const index = availableSelection.findIndex((item) => item === props.initialState.role) + 1;
        if (values.role === index.toString()) {
        } else {
            values.newRole = [availableSelection[values.role - 1]];
            if (index) {
                values.removeRole = [availableSelection[index - 1]];
            }
        }
        if (skill && skill.length) {
            values.skill = skill;
        }
        if (existingSkill && existingSkill.length) {
            values.existingSkill = existingSkill;
        }
        if (removeTag.length) {
            values.removeSkill = removeTag;
        }
        const { id, qbId, email, roleName, role, projects, technology, benchDays, ...data } = values;
        return data;
    };

    const createTagsArray = (form, edit = false) => {
        const tagValues: any = [];
        const existingTagValues: any = [];
        if (form.values.technology && form.values.technology.length) {
            form.values.technology.map((tagItem) => {
                if (edit) {
                    if (tagItem.isActive) {
                        if (tagItem.id) {
                            tagItem.skill = tagItem.tag;
                            const { createdAt, isActive, tag, ...data } = tagItem;
                            tagValues.push(data.skill);
                            existingTagValues.push({ id: data.id, skill: data.skill });
                        } else {
                            tagValues.push(tagItem);
                        }
                    }
                } else {
                    if (tagItem.id) {
                        tagItem.skill = tagItem.tag;
                        const { createdAt, isActive, tag, ...data } = tagItem;
                        tagValues.push(data.skill);
                        existingTagValues.push({ id: data.id, skill: data.skill });
                    } else {
                        tagValues.push(tagItem);
                    }
                }
            });
            setSkill(tagValues);
            setExistingSkill(existingTagValues);
        }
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
                    setFieldTouched,
                    setFieldValue,
                }) => (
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
                                        disabled={props.edit}
                                        name="email"
                                        placeholder="name@qburst.com"
                                        className={errors.email && submitted ? 'input-danger' : ''}
                                    />
                                </div>
                                <div className="col-12 pt-2">
                                    <label>Employee Id</label>
                                    <Field
                                        disabled={props.edit}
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
                                    <label>Technologies</label>
                                    <AutoCompleteChip
                                        onChange={(e) => {
                                            setFieldTouched(`technology`, true);
                                            setFieldValue(`technology`, e);
                                        }}
                                        onDelete={(id) => {
                                            setRemoveTag([...removeTag, id]);
                                        }}
                                        value={values.technology || []}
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
                                        className={
                                            errors.designation && submitted ? 'mySelect input-danger' : 'mySelect'
                                        }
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

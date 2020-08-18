import React from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import CircularProgress from '@material-ui/core/CircularProgress';
import axios from '../../core/axios/index';

interface UserType {
    fullName: string;
}

function sleep(delay = 0) {
    return new Promise((resolve) => {
        setTimeout(resolve, delay);
    });
}

const Asynchronous = (props) => {
    const [open, setOpen] = React.useState(false);
    const [options, setOptions] = React.useState<UserType[]>([]);
    const loading = open && options.length === 0;
    const [initailValue, setInitailValue] = React.useState(
        props.defaultValue && props.defaultValue.fullName
            ? props.defaultValue.fullName
            : props.defaultValue?.userName
            ? props.defaultValue.userName
            : null,
    );

    React.useEffect(() => {
        let active = true;

        if (!loading) {
            return undefined;
        }

        return () => {
            active = false;
        };
    }, [loading]);

    React.useEffect(() => {
        if (!open) {
            setOptions([]);
        }
    }, [open]);

    React.useEffect(() => {
        setInitailValue(
            props.defaultValue && props.defaultValue.fullName
                ? props.defaultValue.fullName
                : props.defaultValue?.userName
                ? props.defaultValue.userName
                : null,
        );
    }, [props.defaultValue]);

    const onChangeHandle = async (value) => {
        let response: any = [];
        if (value && value.target.value && value.target.value !== '') {
            response = await axios.get('user/list?limit=20&skip=0&search=' + value.target.value);
        } else if (value === '') {
            response = await axios.get('user/list?limit=20&skip=0');
        }

        const users = await response.data;
        if (users && users.length) {
            setOptions(Object.keys(users).map((key) => users[key]) as UserType[]);
        }
    };

    const handleChange = (value) => {
        setInitailValue(value.fullName);
    };
    return (
        <Autocomplete
            fullWidth
            open={open}
            onOpen={() => {
                setOpen(true);
            }}
            onClose={() => {
                setOpen(false);
            }}
            placeholder={props.placeholder ?? ''}
            onInputChange={onChangeHandle}
            getOptionLabel={(option: any) => (option.fullName ? option.fullName : option)}
            getOptionSelected={(option: any, value) => {
                return option.fullName === value.fullName ? value.fullName : value;
            }}
            // getOptionLabel={(option) => option.fullName}
            options={options}
            loading={loading}
            onChange={(event, val, reason) => {
                if (val && val.id) {
                    handleChange(val);
                    props.onChange(val);
                }
                // To reset variable value on pressing the clear icon.
                if (props.resetOnClear && reason === 'clear') {
                    props.onChange(initailValue);
                }
            }}
            value={initailValue}
            renderInput={(params) => (
                <TextField
                    className={'TextField ' + (props.errors ? 'input-danger ' : '' + props.styleClass)}
                    {...params}
                    fullWidth
                    placeholder={props.placeholder ?? 'Resource Name'}
                    InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                            <React.Fragment>
                                {loading ? <CircularProgress color="inherit" size={20} /> : null}
                                {params.InputProps.endAdornment}
                            </React.Fragment>
                        ),
                    }}
                />
            )}
        />
    );
};

export default React.memo(Asynchronous);

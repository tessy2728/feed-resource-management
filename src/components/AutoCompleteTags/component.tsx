import React from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import CircularProgress from '@material-ui/core/CircularProgress';
import axios from '../../core/axios/index';
import Chip from '@material-ui/core/Chip';
import { colours } from '../../core/config/tagColors';

interface TechnologyType {
    tag: string;
    id?: string;
}

function sleep(delay = 0) {
    return new Promise((resolve) => {
        setTimeout(resolve, delay);
    });
}

const Asynchronous = (props) => {
    const [open, setOpen] = React.useState(false);
    const [options, setOptions] = React.useState<TechnologyType[]>([]);
    const [inputValue, setInputValue] = React.useState('');
    const [initailValue, setInitailValue] = React.useState(props.value && props.value.length > 0 ? props.value : []);
    const loading = open && options.length === 0;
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
        onChangeHandle('');
    }, [open]);

    React.useEffect(() => {
        setInitailValue(props.value && props.value.length > 0 ? props.value : []);
    }, [props.value]);

    const onChangeHandle = async (value) => {
        if (value) {
            setInputValue(value.target.value);
        }
        let response: any = [];
        if (value && value.target.value && value.target.value !== '') {
            response = await axios.get('project/tag?limit=20&skip=0&search=' + value.target.value);
        } else if (value === '') {
            response = await axios.get('project/tag?limit=20&skip=0');
        }

        const users = await response.data;
        if (users) {
            setOptions(Object.keys(users).map((key) => users[key]) as TechnologyType[]);
        }
    };

    const handleDelete = (chip) => {
        let s = initailValue.filter((chipInit) => chipInit.tag !== chip.tag || chipInit != chip);
        setInitailValue(s);
        props.onChange(s);
        if (chip.id && props.onDelete) {
            props.onDelete(chip.id);
        }
    };

    const handleChange = (value) => {
        setInitailValue(value);
        setInputValue('');
    };
    return (
        <Autocomplete
            multiple
            disableClearable={props.clear || props.disableClearable}
            limitTags={props.clear ? 1 : 10}
            onInputChange={onChangeHandle}
            getOptionLabel={(option: any) => (option.tag ? option.tag : option.skill ? option.skill : option)}
            options={[...initailValue, ...options]}
            filterSelectedOptions
            value={initailValue}
            inputValue={inputValue}
            disabled={props.disabled}
            className={props.className ?? ''}
            // getOptionSelected={(option: any, values) => {
            //     return option.tag === values.tag ? values.tag: values;
            // }}
            // defaultValue={[{ tag: 'Angular', id: '' }]}
            onChange={(event, val) => {
                if (val) {
                    const len = val.length;
                    if (len) {
                        const lastItem = val[len - 1].tag;
                        const index = val.findIndex((item) => item === lastItem);
                        if (index === -1) {
                            handleChange(val);
                            props.onChange(val);
                        }
                    }
                }
            }}
            renderTags={(value: any, getTagProps) => {
                return value.map((option: any, index: number) => (
                    <Chip
                        {...getTagProps({ index })}
                        style={{ backgroundColor: colours[option.tag ? option.tag : option], color: '#fff' }}
                        color="primary"
                        onDelete={(e) => {
                            handleDelete(option);
                        }}
                        disabled={props.disabled}
                        label={option.tag ? option.tag : option}
                    />
                ));
            }}
            renderInput={(params) => (
                <TextField
                    className={'TextField ' + props.classTag}
                    fullWidth
                    {...params}
                    disabled={props.disabled}
                    // placeholder="Add Technologies"
                    placeholder={props.tagPlaceHolder ? props.tagPlaceHolder : 'Add Technologies'}
                />
            )}
        />
    );
};

export default React.memo(Asynchronous);

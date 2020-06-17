import React from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import CircularProgress from '@material-ui/core/CircularProgress';
import axios from '../../core/axios/index';
import Chip from '@material-ui/core/Chip';

interface TechnologyType {
    tag: string;
    id?: string;
}

function sleep(delay = 0) {
    return new Promise((resolve) => {
        setTimeout(resolve, delay);
    });
}

const colours = {
    'React Native': '#9C27B0',
    Angular: '#00ACC1',
    React: '#4CAF50',
    'Node.js': '#E91E63'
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
        onChangeHandle('')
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
        let s = initailValue.filter(chipInit => chipInit.tag !== chip.tag);
        setInitailValue(s);
        props.onChange(s);
        if (chip.id) {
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
            disableClearable={props.clear}
            limitTags={props.clear ? 2 : 10}
            onInputChange={onChangeHandle}
            getOptionLabel={(option: any) => (option.tag ? option.tag : option.skill ? option.skill : option)}
            options={options}
            value={initailValue}
            inputValue={inputValue}
            // defaultValue={[{ tag: 'Angular', id: '' }]}
            onChange={(event, val) => {
                if (val) {
                    handleChange(val);
                    props.onChange(val);
                }
            }}
            renderTags={(value: any, getTagProps) => {
                return value.map((option: any, index: number) => (
                    <Chip
                        {...getTagProps({ index })}
                        style={{backgroundColor:colours[option.tag ? option.tag: option], color:"#fff"}}
                        color="primary"
                        onDelete={(e) => {
                            handleDelete(option);
                        }}
                        label={option.tag ? option.tag : option}
                    />
                ));
            }}
            renderInput={(params) => (
                <TextField
                    className={'TextField ' + props.classTag}
                    fullWidth
                    {...params}
                    // placeholder="Add Technologies"
                    placeholder={props.tagPlaceHolder ? props.tagPlaceHolder : 'Add Technologies'}
                />
            )}
        />
    );
};

export default React.memo(Asynchronous);

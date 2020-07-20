import React from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import CircularProgress from '@material-ui/core/CircularProgress';
import axios from '../../core/axios/index';
import Chip from '@material-ui/core/Chip';
import { colours } from '../../core/utils/tagColors';
import Api from '../../core/config/apiUrls';

interface UserType {
    fullName: string;
    id?: string;
}
interface SkillType {
    tag: string;
    id: string;
}

const Asynchronous = (props) => {
    const [open, setOpen] = React.useState(false);
    const [options, setOptions] = React.useState<UserType[] & SkillType[]>([]);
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
            response = await axios.get(
                (props.listType === 'participants' ? Api.participantList : Api.skillset) + value.target.value,
            );
        } else if (value === '') {
            response = await axios.get(
                props.listType === 'participants' ? Api.participantListWithoutSearch : Api.skillsetWithoutSearchParam,
            );
        }

        const users = await response.data;
        if (users) {
            console.log(users);
            setOptions(Object.keys(users).map((key) => users[key]) as UserType[] & SkillType[]);
        }
    };

    const handleDelete = (chip) => {
        let s =
            props.listType === 'participants'
                ? initailValue.filter((chipInit) => chipInit.fullName !== chip.fullName)
                : initailValue.filter((chipInit) => chipInit.tag !== chip.tag);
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
            disableClearable={props.clear}
            limitTags={props.clear ? 1 : 10}
            onInputChange={onChangeHandle}
            fullWidth
            getOptionLabel={(option: any) =>
                props.listType === 'participants' ? option.fullName ?? option : option.tag ?? option
            }
            options={[...initailValue, ...options]}
            filterSelectedOptions
            value={initailValue}
            inputValue={inputValue}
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
                        style={{ backgroundColor: '#fff', color: '#333' }}
                        onDelete={(e) => {
                            handleDelete(option);
                        }}
                        label={props.listType === 'participants' ? option.fullName ?? option : option.tag ?? option}
                    />
                ));
            }}
            renderInput={(params) => (
                <TextField
                    className={'TextField ' + props.class}
                    fullWidth
                    {...params}
                    placeholder={props.placeHolder ? props.placeHolder : 'Add Participants'}
                />
            )}
        />
    );
};

export default React.memo(Asynchronous);

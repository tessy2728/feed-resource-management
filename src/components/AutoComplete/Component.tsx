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

    React.useEffect(() => {
        let active = true;

        if (!loading) {
            return undefined;
        }

        // (async () => {
        //     const response = await axios.get('user/list?limit=20&skip=0&search=');
        //     await sleep(1e3); // For demo purposes.
        //     const users = await response.data;
        //     if (active) {
        //         setOptions(Object.keys(users).map((key) => users[key]) as CountryType[]);
        //     }
        // })();

        return () => {
            active = false;
        };
    }, [loading]);

    React.useEffect(() => {
        if (!open) {
            setOptions([]);
        }
    }, [open]);

    const onChangeHandle = async (value) => {
        let response: any = [];
        if (value.target.value !== '') {
            response = await axios.get('user/list?limit=20&skip=0&search=' + value.target.value);
        } else {
            response = await axios.get('user/list?limit=20&skip=0');
        }

        const users = await response.data;
        setOptions(Object.keys(users).map((key) => users[key]) as UserType[]);
    };

    return (
        <Autocomplete
            id="asynchronous-demo"
            fullWidth
            open={open}
            onOpen={() => {
                setOpen(true);
            }}
            onClose={() => {
                setOpen(false);
            }}
            onInputChange={onChangeHandle}
            getOptionSelected={(option, value) => option.fullName === value.fullName}
            getOptionLabel={(option) => option.fullName}
            options={options}
            loading={loading}
            onChange={(event, val) => {
                if (val && val.id) {
                    props.onChange(val.id);
                }
            }}
            // onChange={props.onChange}
            renderInput={(params) => (
                <TextField
                    className="TextField"
                    {...params}
                    fullWidth
                    placeholder="Resource Name"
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

export default Asynchronous;

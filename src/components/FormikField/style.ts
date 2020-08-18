import styled from 'styled-components';
import { Field } from 'formik';
import { CALENDAR_COLOURS } from '../../core/config/tagColors';

export const FormikFieldLayout = styled.div`
    margin: 5px;
    .MuiFormHelperText-root {
        width: 200px;
        color: ${(props) => props.theme.errorRed};
    }
    .MuiInputBase-input {
        border-bottom: 1px solid ${CALENDAR_COLOURS.veryLightGrey};
        border-radius: 0;
        outline: none;
    }
    input {
        background-color: transparent !important;
        &:focus {
            border-bottom: 1px solid ${CALENDAR_COLOURS.almond};
            border-top: 0;
            border-left: 0;
            border-right: 0;
        }
    }
`;

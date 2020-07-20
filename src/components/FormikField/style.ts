import styled from 'styled-components';
import { Field } from 'formik';
import { CALANDAR_COLOURS } from '../../core/utils/tagColors';

export const FormikFieldLayout = styled.div`
    margin: 5px;
    .MuiFormHelperText-root {
        width: 200px;
        color: ${(props) => props.theme.errorRed};
    }
    .MuiInputBase-input {
        border-bottom: 1px solid ${CALANDAR_COLOURS.veryLightGrey};
        border-radius: 0;
        outline: none;
    }
    input {
        background-color: transparent !important;
        &:focus {
            border-bottom: 1px solid ${CALANDAR_COLOURS.almond};
            border-top: 0;
            border-left: 0;
            border-right: 0;
        }
    }
`;

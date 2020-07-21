import styled from 'styled-components';
import { CALANDAR_COLOURS } from '../../core/utils/tagColors';

export const FieldWrapper = styled.div`
    display: flex;
`;
export const FlexColumn = styled.div`
    display: flex;
    flex-direction: column;
    &.full-width {
        width: 100%;
    }
`;
export const CreateEventFormLayout = styled.section`
    overflow: hidden;
    margin-right: 40px;
    .textarea-label {
        font-size: 12px;
        text-align: left;
        width: 300px;
        margin-top: 17px;
    }
    .textarea-wrapper {
        border-radius: 0;
        font-size: 16px;
        font-weight: normal;
        color: ${CALANDAR_COLOURS.black};
    }
    .icon {
        margin: 19px 10px 0 0;
        circle {
            animation: none;
            fill: ${CALANDAR_COLOURS.black};
        }
    }
    .event-title {
        margin-left: 6%;
    }
    .pills {
        margin-left: 28px;
    }
    .select-group {
        border-bottom: 1px solid ${CALANDAR_COLOURS.veryLightGrey};
    }
    .TextField {
        padding: 6px !important;
        border-radius: 0 !important;
        border-bottom: 1px solid ${CALANDAR_COLOURS.lightGrey} !important;
        border-left: 0 !important;
        border-top: 0 !important;
        border-right: 0 !important;
        color: ${CALANDAR_COLOURS.black} !important;
        input {
            color: ${CALANDAR_COLOURS.black} !important;
        }
        .MuiChip-deleteIcon {
            height: 16px;
            width: 16px;
        }
    }
    .MuiFormHelperText-root {
        color: ${CALANDAR_COLOURS.errorRed};
    }
    .error {
        color: ${CALANDAR_COLOURS.errorRed};
        font-size: 12px;
        margin-left: 8px;
    }
    .participant-error {
        margin-left: 34px;
    }
`;

export const ButtonWrapper = styled.div`
    display: flex;
    justify-content: flex-end;
    margin-top: 5px;
`;

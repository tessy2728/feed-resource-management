import styled from 'styled-components';
import { CALENDAR_COLOURS } from '../../core/config/tagColors';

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
        font-size: 14.4px;
        font-weight: normal;
        margin-top: 22px;
        color: ${CALENDAR_COLOURS.black};
    }
    .icon {
        margin: 19px 10px 0 0;
        circle {
            animation: none;
            fill: ${CALENDAR_COLOURS.black};
        }
    }
    .teams {
        width: 100%;
    }
    .time-icon {
        margin-top: 28px;
    }
    .event-title {
        margin-left: 6%;
        input {
            font-size: 14.4px;
        }
    }
    .taken {
        input {
            font-size: 14.4px;
        }
    }
    .pills {
        margin-left: 28px;
    }
    .select-group {
        border-bottom: 1px solid ${CALENDAR_COLOURS.veryLightGrey};
    }
    .TextField {
        padding: 6px !important;
        border-radius: 0 !important;
        border-bottom: 1px solid ${CALENDAR_COLOURS.lightGrey} !important;
        border-left: 0 !important;
        border-top: 0 !important;
        border-right: 0 !important;
        color: ${CALENDAR_COLOURS.black} !important;
        input {
            //color: ${CALENDAR_COLOURS.black} !important;
            color: rgba(51, 51, 51, 0.8) !important;
        }
        .MuiChip-deleteIcon {
            height: 16px;
            width: 16px;
        }
    }
    .MuiFormHelperText-root {
        color: ${CALENDAR_COLOURS.errorRed};
    }
    .field-width {
        margin-top: 6px;
        margin-right: 20px;
        input {
            border-radius: 0 !important;
            border-bottom: 1px solid ${CALENDAR_COLOURS.lightGrey} !important;
        }
    }
    .error {
        color: ${CALENDAR_COLOURS.errorRed};
        font-size: 12px;
        margin-left: 8px;
    }
    .participant-error {
        margin-left: 34px;
    }
    .invities .MuiAutocomplete-clearIndicator {
        display: none;
    }
`;

export const ButtonWrapper = styled.div`
    display: flex;
    justify-content: flex-end;
    margin-top: 5px;
`;
export const ButtonToolbar = styled.section`
    .rbc-btn-group {
        margin-left: 8px;
        margin-right: 8px;
    }
    .rbc-btn-group {
        .MuiSvgIcon-root {
            cursor: pointer;
        }
    }
`;

export const CalendarWrapper = styled.div`
    height: 500pt;
    background-color: #fff;
    .rbc-toolbar {
        margin-top: 10px;
    }
`;
export const ViewEventWrapper = styled.section`
    .title {
        font-size: 18px;
        max-width: 300px;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .chip {
        margin-left: 10px;
        margin-bottom: 9px;
    }
    .group-item {
        margin: 4px 5px 0 0;
    }
    .list {
        margin: 0 auto;
        width: 100%;
        box-shadow: none;
        :hover {
            background-color: ${CALENDAR_COLOURS.lightGrey};
        }
        :before {
            background-color: transparent;
        }
        .MuiExpansionPanelSummary-root {
            min-height: 40px;
        }
        .MuiExpansionPanelSummary-content {
            margin: 10px 0;
        }
        .MuiIconButton-root {
            padding: 8px;
        }
    }
    .participant-icon {
        margin: 10px 0 0 0;
    }
    .icon {
        margin-right: 14px;
        circle {
            animation: none;
            fill: ${CALENDAR_COLOURS.black};
        }
    }
    .icon-panel {
        display: flex;
        justify-content: flex-end;
    }
    .action-icon {
        cursor: pointer;
    }
    .participants-ul {
        display: flex;
        flex-wrap: wrap;
    }
    .participants-li {
        width: auto !important;
        padding-left: 0;
        padding-right: 5px;
    }
`;
export const AgendaLayout = styled.section`
    padding: 8px;
    .rbc-agenda-view {
        flex-direction: row !important;
        flex-wrap: wrap;
        justify-content: start;
        align-item: center;
    }
`;

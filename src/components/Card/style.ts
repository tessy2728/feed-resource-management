import styled from 'styled-components';
import { CALENDAR_COLOURS } from '../../core/utils/tagColors';

export const CardLayout = styled.section`
    display: flex;
    border: 1px solid ${CALENDAR_COLOURS.darkBlue};
    width: 45%;
    margin: 10px 20px 10px 0;
`;
export const LeftContent = styled.span`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: ${CALENDAR_COLOURS.darkBlue};
    box-shadow: inset 0px 0px 50px -5px ${CALENDAR_COLOURS.darkBlue};
    color: ${CALENDAR_COLOURS.pureWhite};
    padding: 24px;
    font-size: 36px;
    font-weight: 700;
    width: 140px;
    .month {
        font-size: 16px;
    }
    .year {
        font-size: 14.4px;
    }
`;
export const Content = styled.span`
    color: ${CALENDAR_COLOURS.darkBlue};
    padding: 10px 25px;
    .list-title {
        font-size: 18px;
        font-weight: 700;
        margin-bottom: 10px;
    }
    .chip {
        border-radius: 0;
        font-size: 12px;
    }
    .bell-icon {
        margin-right: 2px;
    }
    .time-icon {
        font-size: 15px;
        margin: 0 10px 4px 3px;
    }
`;
export const RightContent = styled.span``;

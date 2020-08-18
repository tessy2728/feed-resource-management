import styled from 'styled-components';
import { CALENDAR_COLOURS } from '../../core/config/tagColors';
interface YourProps {
    select: boolean;
}
export const ChipWrapper = styled.span<YourProps>`
    div {
        color: ${(props) => (props.select ? `${CALENDAR_COLOURS.pureWhite}` : `${CALENDAR_COLOURS.darkBlue}`)};
        background-color: ${(props) =>
            props.select ? `${CALENDAR_COLOURS.darkBlue}` : `${CALENDAR_COLOURS.pureWhite}`} !important;
    }
`;

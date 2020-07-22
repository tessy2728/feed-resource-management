import styled from 'styled-components';

interface YourProps {
    select: boolean;
}
export const ChipWrapper = styled.span<YourProps>`
    div {
        color: ${(props) => (props.select ? '#fff' : '#192d3e')};
        background-color: ${(props) => (props.select ? '#192d3e' : '#fff')} !important;
    }
`;

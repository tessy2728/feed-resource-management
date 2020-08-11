import styled from 'styled-components';

export const Layout = styled.div`
    .menu {
        border: 1px solid;
    }
    @media (max-width: 1500px) {
        .actions {
            width: 220px;
        }
    }
    @media (max-width: 1280px) {
        .large-devices {
            display: none;
        }
        .actions {
            width: 120px;
        }
    }
    @media (min-width: 1281px) {
        .small-device {
            display: none;
        }
    }
`;

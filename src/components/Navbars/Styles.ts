import styled from 'styled-components';

export const MainContainer = styled.div`
    .navbar-container {
        display: flex;
        align-items: center;
        min-height: 8vh;
        justify-content: flex-end;
        margin-right: 3rem;
    }
    .dropdown-container {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    .name-container {
        margin-left: 1rem;
    }
    .caret-icon {

    }
    .image-container {
        img {
            display: block;
            height: 43px;
            width: 43px;
            border-radius: 50%;
        }
    }
    .dehaze-icon {
        color: #283144;
        position: absolute;
        left: 0;
        font-size: 2.5em;
        cursor: pointer;
        padding: 8px;
        border-radius: 50%;
        &:hover {
            background-color: rgba(255, 255, 255, 0.08);
        }
    }
`;

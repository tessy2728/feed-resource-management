import styled from 'styled-components';

export const Layout = styled.div`
    min-height: 27vh;
    background-color: #172b3b;
    padding: 2rem;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    .project-container {
        margin-bottom: 3rem;
        width: 100%;
        color: #fff;
        justify-content: space-between;
        display: flex;
        align-items: center;
    }
    .heading {
        display: flex;
        align-items: center;
        font-size: 1rem;
        font-weight: 600;
        .heading-text {
            padding-left: 6px;
        }
    }
    .search-container {
        background-color: #fff;
        padding: 8px;
        border-radius: 5px;
        width: 15rem;
        margin: 0 8px;
        .search-icon {
            color: gray;
            margin-right: 5px;
        }
        input {
            border: none;
            outline: none;
        }
        .filter-text {
            width: 30rem;
            padding: 0;
        }
        .user-filter-text {
            width: 7rem;
            padding: 0;
        }
        @media (max-width: 1368px) {
            .user-filter-text {
                width: 4rem;
                padding: 0;
            }
        }
    }
    .btn {
        margin: 0;
        padding: 10px 22px;
    }
    .btn-add {
        background-color: #61dafb;
        border-radius: 5px;
        color: black;
        font-size: 1rem;
        font-weight: 500;
        min-width: 8rem;
        font-family: 'Muli', sans-serif;
        &:hover {
            background-color: #33c2f8;
        }
    }
    .btn-add-icon {
        background-color: #61dafb;
        border-radius: 5px;
        color: black;
        font-size: 1rem;
        font-weight: 500;
        font-family: 'Muli', sans-serif;
        padding: 8px 20px;
        &:hover {
            background-color: #33c2f8;
        }
    }
    .btn-cancel {
        padding: 8px 11px;
        background-color: #61dafb;
        opacity: 0.85;
        border-radius: 5px;
        color: black;
        font-size: 1rem;
        font-weight: 500;
        margin-right: 5px;
        font-family: 'Muli', sans-serif;
        &:hover {
            background-color: #33c2f8;
        }
    }
    .add-button-container {
        display: flex;
        align-items: center;
    }

    .autocomplete-search {
        margin-right: 8px;
        padding: 5px 5px !important;
        border-radius: 5px !important;
        width: 13rem !important;
    }

    @media (max-width: 1368px) {
        .search-container {
            width: 11rem;
        }
    }
`;

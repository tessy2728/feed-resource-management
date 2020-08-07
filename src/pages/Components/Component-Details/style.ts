import styled from 'styled-components';

export const MainContainer = styled.div`
    font-family: 'Muli', sans-serif;
    .detail-container {
        display: flex;
        position: relative;
        align-items: center;
        .content-container {
            width: 60%;
            min-height: 400px;
            .title-container {
                flex: 1;
            }
            .url-container {
                max-width: 20em;
            }
            .date {
                color: #192d3e;
                font-size: 14px;
                font-weight: 300;
                display: inline-block;
            }
        }
        .notes-container {
            flex: 1;
            align-self: flex-start;
            overflow: hidden;
            overflow-y: scroll;
            background-color: #f4faff;
            width: 38%;

            border-style: solid;
            border-width: 0px 0px 0px 1px;
            border-color: #f1f1f1;

            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;

            .notes {
                font-color: '#00008B';
                font-weight: 700;
                font-style: italic;
            }
            .notes-wrapper {
                border-style: solid;
                border-width: 0px 0px 1px 0px;
                border-color: #f1f1f1;
                line-height: 1.3;
                font-weight: 500;
                .date {
                    font-style: italic;
                    // font-size: 12px;
                    font-weight: 200;
                }
            }
        }
    }
    .status-container {
        display: flex;
        justify-content: space-between;
        .status {
            font-weight: 700;
        }
    }
    .technology {
        display: inline-block;
        flex: 1;
    }
    .name {
        color: #192d3e;
        font-size: 25px;
        font-weight: 500;
        line-height: 20px;
    }
    .description {
        color: #192d3e;
        font-size: 14px;
        font-weight: 300;
        line-height: 1.3;
    }
    .email {
        color: #192d3e;
        font-size: 14px;
        font-weight: 500;
    }
    .owner-name {
        display: inline-block;
        align-items: center;
    }
`;

import styled from 'styled-components';

export const MainContainer = styled.div`
    font-family: 'Muli', sans-serif;
    .circle {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        color: #fff;
        text-align: center;
        vertical-align: middle;
        background: #192d3e;
        font-size: 40px;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .detail-container {
        display: flex;
        align-items: center;
        margin-right: 20px;
        .avatar-container {
            flex: 1;
        }
        .content-container {
            flex: 3;
        }
    }
    .id-group-container {
        display: flex;
        justify-content: space-between;
    }
    .email-skill {
        display: flex;
        justify-content: space-between;
    }
    .skills-container {
        position: absolute;
        right: 6%;
    }
    .fullName {
        color: #192d3e;
        font-size: 25px;
        font-weight: 500;
        line-height: 20px;
    }
    .designation {
        color: #192d3e;
        font-size: 14px;
        font-weight: 300;
    }
    .email {
        color: #192d3e;
        font-size: 14px;
        font-weight: 500;
    }
    .emp-id {
        display: flex;
        align-items: center;
    }
`;

import styled from 'styled-components';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';

export const DashboardWrapper = styled.div`
    margin: 50px;
`;

export const GridWrapper = styled.div`
    margin-top: 20px;
    width: 100%;
`;

export const OverviewCardWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    height: 120px;
    max-width: 300px;
    background-color: white;
    box-shadow: 0 1px 4px 0 rgba(0, 0, 0, 0.14);
    border-radius: 5px;
`;

export const MainContentWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    width: 100%;
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: flex-end;
`;

export const useStyles = makeStyles({
    cardIcon: {
        fontSize: '60px',
    },
    separator: {
        width: '100%',
        margin: '80px 0',
    },
    graphWrapper: {
        boxShadow: '0 1px 4px 0 rgba(0,0,0,.14)',
        border: '1px solid rgb(0, 0, 0, 0.1)',
        borderRadius: '10px',
        backgroundColor: 'white',
        marginTop: '50px',
    },
    billableSparkLine: {
        backgroundColor: 'rgb(255, 190, 11) !important',
    },
    billableSparkLineBuffer: {
        backgroundColor: 'rgb(255, 190, 11, 0.3) !important',
    },
    sectionHeader: {
        width: '100%',
        fontWeight: 600,
    },
});

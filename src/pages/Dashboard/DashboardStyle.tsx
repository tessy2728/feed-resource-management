import styled from 'styled-components';
import { makeStyles } from '@material-ui/core/styles';

export const DashboardWrapper = styled.div`
    margin: 50px;
    a:hover {
        text-decoration: none;
    }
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

export const ProjectsOverviewCardWrapper = styled(OverviewCardWrapper)`
    max-width: 620px;
    height: auto;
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
        margin: '20px 0',
    },
    graphWrapper: {
        boxShadow: '0 1px 4px 0 rgba(0,0,0,.14)',
        border: '1px solid rgb(0, 0, 0, 0.1)',
        borderRadius: '10px',
        backgroundColor: 'white',
        padding: '15px',
    },
    sparkLine: {
        backgroundColor: (props: SparkLineProps) => `${props.barColor || 'rgb(25, 45, 62)'} !important`,
    },
    sparkLineBackground: {
        backgroundColor: (props: SparkLineProps) => `${props.barBackgroungColor || 'rgb(25, 45, 62, 0.3)'} !important`,
    },
    sectionHeader: {
        width: '100%',
        fontWeight: 600,
        alignItems: 'flex-end'
    },
    projectSplitUpWrapper: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        '& a, a:hover': {
            color: 'rgba(0, 0, 0, 0.54)',
            cursor: 'pointer',
        },
    },
    chartFilterText: {
        marginRight: '5px',
    },
    chartLoaderWrapper: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
    },
    chartHeader: {
        marginTop: '20px',
        marginBottom: '10px',
    },
});

type SparkLineProps = {
    barColor?: string;
    barBackgroungColor?: string;
};

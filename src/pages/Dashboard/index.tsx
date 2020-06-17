import React, { useEffect, useMemo } from 'react';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import { Bar, Doughnut } from 'react-chartjs-2';
import PersonIcon from '@material-ui/icons/Person';
import PieChartIcon from '@material-ui/icons/PieChart';
import EventSeaticon from '@material-ui/icons/EventSeat';
import AssignmentIcon from '@material-ui/icons/Assignment';
import { useDispatch, useSelector } from 'react-redux';
import { get, find } from 'lodash';
import { Link } from 'react-router-dom';

import {
    DashboardWrapper,
    GridWrapper,
    ProjectsOverviewCardWrapper,
    MainContentWrapper,
    ContentWrapper,
    useStyles,
} from './DashboardStyle';
import { getDashboardData } from '../../slices/dashboardSlice';
import OverviewCard from './OverviewCard';
import ProgressBar from './ProgressBar';
import { colours as technologiesThemeColors } from '../../core/utils/tagColors';
import { DefaultStore } from '../../core/model/store.model';

const barChartOptions = {
    maintainAspectRatio: false,
    scales: {
        yAxes: [
            {
                ticks: {
                    beginAtZero: true,
                    stepSize: 1,
                },
            },
        ],
    },
    title: {
        display: true,
        text: 'Employees by skills',
    },
    legend: {
        display: false,
    },
};

const doughnutChartOptions = {
    cutoutPercentage: 70,
    maintainAspectRatio: false,
    title: {
        display: true,
        text: 'Benched employees by skills',
    },
};

const dashboardColours = {
    users: {
        primary: 'rgb(255, 190, 11)',
        light: 'rgb(255, 190, 11, 0.3)',
    },
    billable: {
        primary: 'rgb(6, 214, 160)',
        light: 'rgb(6, 214, 160, 0.3)',
    },
    benched: {
        primary: 'rgb(230, 57, 70)',
        light: 'rgb(230, 57, 70, 0.3)',
    },
    shadow: {
        primary: 'rgb(230, 57, 70)',
        light: 'rgb(230, 57, 70, 0.3)',
    },
};

const Dashboard = () => {
    const styles = useStyles({});

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getDashboardData());
    }, []);

    const totalUsers = useSelector((state: DefaultStore) => state.dashboard.totalUsers);

    const allocatedUserCount = useSelector((state: DefaultStore) => state.dashboard.allocatedUserCount);

    const unallocatedUserCount = useSelector((state: DefaultStore) => state.dashboard.unallocatedUserCount);

    const shadowUserCount = useSelector((state: DefaultStore) => state.dashboard.shadowUserCount);

    const projectCount = useSelector((state: DefaultStore) => state.dashboard.projectCount);

    const splittedAllocatedUserSkillCount = useSelector(
        (state: DefaultStore) => state.dashboard.splittedAllocatedUserSkillCount,
    );

    const splittedUnAllocatedUserSkillCount = useSelector(
        (state: DefaultStore) => state.dashboard.splittedUnAllocatedUserSkillCount,
    );

    const splittedUserSkillCount = useSelector((state: DefaultStore) => state.dashboard.splittedUserSkillCount);

    const projectTechnologyCount = useSelector((state: DefaultStore) => state.dashboard.projectTechnologyCount);

    const technologies = useMemo(() => splittedUserSkillCount.map((elem: Record<any, string>) => elem.skill), [
        splittedUserSkillCount,
    ]);

    const technologiesThemeArray = useMemo(
        () => technologies.map((technology) => technologiesThemeColors[technology]),
        [technologies],
    );

    const allocatedCount: Array<number> = [],
        unallocatedCount: Array<number> = [];

    //parse data from api for graphs
    technologies.forEach((skill: string) => {
        allocatedCount.push(parseInt(get(find(splittedAllocatedUserSkillCount, { skill }), 'count', 0) || undefined));
        unallocatedCount.push(
            parseInt(get(find(splittedUnAllocatedUserSkillCount, { skill }), 'count', 0) || undefined),
        );
    });

    const barChartData = {
        labels: technologies,
        datasets: [
            {
                backgroundColor: technologiesThemeArray,
                barThickness: 20,
                categoryPercentage: 0.4,
                data: allocatedCount,
            },
        ],
    };

    const doughnutChartData = {
        datasets: [
            {
                backgroundColor: technologiesThemeArray,
                data: unallocatedCount,
            },
        ],
        // These labels appear in the legend and in the tooltips when hovering different arcs
        labels: technologies,
    };

    return (
        <DashboardWrapper>
            <Grid container direction="row" spacing={6}>
                <Grid item lg={6} xs={12}>
                    <Typography variant="subtitle1" color="textPrimary" component="p" className={styles.sectionHeader}>
                        Users
                    </Typography>
                    <GridWrapper>
                        <Grid container spacing={4} justify="flex-start">
                            <Grid item xs={12} lg={5}>
                                <Link to="/home/user-page">
                                    <OverviewCard
                                        title="Employees"
                                        content={totalUsers}
                                        icon={
                                            <PersonIcon
                                                style={{
                                                    color: dashboardColours.users.primary,
                                                }}
                                                className={styles.cardIcon}
                                            />
                                        }
                                        subInfo={
                                            <ProgressBar
                                                barColor={dashboardColours.users.primary}
                                                barBackgroungColor={dashboardColours.users.light}
                                                value={100}
                                                tooltip={`${totalUsers} / ${totalUsers} employees`}
                                            />
                                        }
                                    />
                                </Link>
                            </Grid>
                            <Grid item xs={12} lg={5}>
                                <Link to={{ pathname: '/home/user-page', state: { filterValue: 'billable' } }}>
                                    <OverviewCard
                                        title="Billable"
                                        content={allocatedUserCount}
                                        icon={
                                            <PieChartIcon
                                                style={{
                                                    color: dashboardColours.billable.primary,
                                                }}
                                                className={styles.cardIcon}
                                            />
                                        }
                                        subInfo={
                                            <ProgressBar
                                                barColor={dashboardColours.billable.primary}
                                                barBackgroungColor={dashboardColours.billable.light}
                                                value={(allocatedUserCount / totalUsers) * 100}
                                                tooltip={`${allocatedUserCount} / ${totalUsers} employees`}
                                            />
                                        }
                                    />
                                </Link>
                            </Grid>
                            <Grid item xs={12} lg={5}>
                                <Link to={{ pathname: '/home/user-page', state: { filterValue: 'unallocated' } }}>
                                    <OverviewCard
                                        title="Benched"
                                        content={unallocatedUserCount}
                                        icon={
                                            <EventSeaticon
                                                style={{
                                                    color: dashboardColours.benched.primary,
                                                }}
                                                className={styles.cardIcon}
                                            />
                                        }
                                        subInfo={
                                            <ProgressBar
                                                barColor={dashboardColours.benched.primary}
                                                barBackgroungColor={dashboardColours.benched.light}
                                                value={(unallocatedUserCount / totalUsers) * 100}
                                                tooltip={`${unallocatedUserCount} / ${totalUsers} employees`}
                                            />
                                        }
                                    />
                                </Link>
                            </Grid>
                            <Grid item xs={12} lg={5}>
                                <Link to={{ pathname: '/home/user-page', state: { filterValue: 'nonBillable' } }}>
                                    <OverviewCard
                                        title="Shadow"
                                        content={shadowUserCount}
                                        icon={
                                            <EventSeaticon
                                                style={{
                                                    color: dashboardColours.shadow.primary,
                                                }}
                                                className={styles.cardIcon}
                                            />
                                        }
                                        subInfo={
                                            <ProgressBar
                                                barColor={dashboardColours.shadow.primary}
                                                barBackgroungColor={dashboardColours.shadow.light}
                                                value={(shadowUserCount / totalUsers) * 100}
                                                tooltip={`${shadowUserCount} / ${totalUsers} employess`}
                                            />
                                        }
                                    />
                                </Link>
                            </Grid>
                        </Grid>
                    </GridWrapper>
                    <Divider light className={styles.separator} />
                    <Typography variant="subtitle1" color="textPrimary" component="p" className={styles.sectionHeader}>
                        Projects
                    </Typography>
                    <GridWrapper>
                        <Grid container spacing={4} justify="flex-start">
                            <Grid item xs={12} lg={12}>
                                <ProjectsOverviewCardWrapper>
                                    <Grid container spacing={4}>
                                        <Grid item lg={4}>
                                            <MainContentWrapper>
                                                <AssignmentIcon
                                                    style={{
                                                        color: 'rgb(49,50,123)',
                                                    }}
                                                    className={styles.cardIcon}
                                                />
                                                <ContentWrapper>
                                                    <Typography variant="h4" color="textSecondary" component="p">
                                                        {projectCount}
                                                    </Typography>
                                                    <Typography variant="subtitle1" color="textSecondary" component="p">
                                                        Active
                                                    </Typography>
                                                </ContentWrapper>
                                            </MainContentWrapper>
                                        </Grid>
                                        <Grid item lg={8} className={styles.projectSplitUpWrapper}>
                                            {technologies.map((technology: string, index: number) => {
                                                const count = get(
                                                    find(projectTechnologyCount, { skill: technology }),
                                                    'count',
                                                    0,
                                                );
                                                return (
                                                    <div key={technology}>
                                                        <Typography variant="subtitle1" component="p">
                                                            {technology}
                                                        </Typography>
                                                        <ProgressBar
                                                            barColor={technologiesThemeColors[technology]}
                                                            value={(count / projectCount) * 100}
                                                            tooltip={`${count} / ${projectCount} projects`}
                                                        />
                                                    </div>
                                                );
                                            })}
                                        </Grid>
                                    </Grid>
                                </ProjectsOverviewCardWrapper>
                            </Grid>
                        </Grid>
                    </GridWrapper>
                </Grid>
                <Grid item lg={5} xs={12}>
                    <Grid container justify="space-evenly" direction="column" spacing={5}>
                        <Grid item xs={12} lg={12} className={styles.graphWrapper}>
                            <Bar data={barChartData} width={40} height={300} options={barChartOptions} />
                        </Grid>
                        <Grid item xs={12} lg={12} className={styles.graphWrapper}>
                            <Doughnut data={doughnutChartData} width={40} height={300} options={doughnutChartOptions} />
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </DashboardWrapper>
    );
};
export default Dashboard;

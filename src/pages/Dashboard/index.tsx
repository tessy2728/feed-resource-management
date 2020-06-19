import React, { useEffect, useMemo } from 'react';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import { Bar, Doughnut } from 'react-chartjs-2';
import PersonIcon from '@material-ui/icons/Person';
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
import { ReactComponent as BillableIcon } from '../../assets/img/billable.svg';
import { ReactComponent as BenchedIcon } from '../../assets/img/benched.svg';
import { ReactComponent as ShadowIcon } from '../../assets/img/shadow.svg';
import { Roles } from '../../components/PrivateRoutes/roles';

const barChartOptions = {
    maintainAspectRatio: false,
    scales: {
        yAxes: [
            {
                ticks: {
                    beginAtZero: true,
                    stepSize: 5,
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
        primary: 'rgb(69, 73, 74)',
        light: 'rgb(69, 73, 74, 0.3)',
    },
};

const technologies = Object.keys(technologiesThemeColors);

const Dashboard = () => {
    const styles = useStyles({});

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getDashboardData());
    }, []);

    // TODO: load profile data to redux on initial page load
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');

    const totalUsers = useSelector((state: DefaultStore) => state.dashboard.totalUsers);

    const billableUserCount = useSelector((state: DefaultStore) => state.dashboard.billableUserCount);

    const allocatedUserCount = useSelector((state: DefaultStore) => state.dashboard.allocatedUserCount);

    const projectTypeCount = useSelector((state: DefaultStore) => state.dashboard.projectTypeCount);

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

    const technologiesThemeArray = useMemo(
        () => technologies.map((technology) => technologiesThemeColors[technology]),
        [technologies],
    );

    const allocatedCount: Array<number> = [],
        unallocatedCount: Array<number> = [];

    //parse data from api for graphs
    technologies.forEach((skill: string) => {
        allocatedCount.push(parseInt(get(find(splittedUserSkillCount, { skill }), 'count', 0) || undefined));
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

    const getProjectTypeCount = (type: 'TM' | 'FC') => get(find(projectTypeCount, { projectType: type }), 'count', 0);

    return (
        <DashboardWrapper>
            <Grid container direction="row" spacing={6} justify="space-evenly" alignItems="flex-start">
                <Grid item lg={5} xs={12}>
                    <Typography variant="subtitle1" color="textPrimary" component="p" className={styles.sectionHeader}>
                        Users
                    </Typography>
                    <GridWrapper>
                        <Grid container spacing={4} justify="flex-start">
                            <Grid item xs={12} lg={6}>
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
                            <Grid item xs={12} lg={6}>
                                <Link to={{ pathname: '/home/user-page', state: { filterValue: 'billable' } }}>
                                    <OverviewCard
                                        title="Billable"
                                        content={billableUserCount}
                                        icon={
                                            <BillableIcon
                                                width={60}
                                                height={60}
                                                fill={dashboardColours.billable.primary}
                                            />
                                        }
                                        subInfo={
                                            <ProgressBar
                                                barColor={dashboardColours.billable.primary}
                                                barBackgroungColor={dashboardColours.billable.light}
                                                value={(billableUserCount / totalUsers) * 100}
                                                tooltip={`${billableUserCount} / ${totalUsers} employees`}
                                            />
                                        }
                                    />
                                </Link>
                            </Grid>

                            {/* only show benched data to Admin and manager */}
                            {[Roles.Admin, Roles.Manager].includes(profileData.role) && (
                                <Grid item xs={12} lg={6}>
                                    <Link to={{ pathname: '/home/user-page', state: { filterValue: 'unallocated' } }}>
                                        <OverviewCard
                                            title="Benched"
                                            content={unallocatedUserCount}
                                            icon={
                                                <BenchedIcon
                                                    width={60}
                                                    height={60}
                                                    fill={dashboardColours.benched.primary}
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
                            )}
                            <Grid item xs={12} lg={6}>
                                <Link to={{ pathname: '/home/user-page', state: { filterValue: 'nonBillable' } }}>
                                    <OverviewCard
                                        title="Shadow"
                                        content={shadowUserCount}
                                        icon={
                                            <ShadowIcon width={60} height={60} fill={dashboardColours.shadow.primary} />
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
                </Grid>
                <Grid item lg={5} xs={12}>
                    <Typography variant="subtitle1" color="textPrimary" component="p" className={styles.sectionHeader}>
                        Projects
                    </Typography>
                    <GridWrapper>
                        <Grid container spacing={4} justify="flex-start">
                            <Grid item xs={12} lg={12}>
                                <ProjectsOverviewCardWrapper>
                                    <Grid container spacing={4}>
                                        <Grid item lg={4} style={{ borderRight: '1px solid rgb(217,217,222)' }}>
                                            <Grid container direction="column" spacing={2}>
                                                <Grid item lg={12}>
                                                    <Link to="/home/projects">
                                                        <MainContentWrapper>
                                                            <AssignmentIcon
                                                                style={{
                                                                    color: 'rgb(49,50,123)',
                                                                }}
                                                                className={styles.cardIcon}
                                                            />
                                                            <ContentWrapper>
                                                                <Typography
                                                                    variant="h4"
                                                                    color="textSecondary"
                                                                    component="p"
                                                                >
                                                                    {projectCount}
                                                                </Typography>
                                                                <Typography
                                                                    variant="h6"
                                                                    color="textSecondary"
                                                                    component="p"
                                                                >
                                                                    Active
                                                                </Typography>
                                                            </ContentWrapper>
                                                        </MainContentWrapper>
                                                    </Link>
                                                </Grid>
                                                <Grid item lg={12}>
                                                    <Link
                                                        to={{
                                                            pathname: '/home/projects',
                                                            state: { filterProjectType: 'TM' },
                                                        }}
                                                    >
                                                        <ContentWrapper>
                                                            <Typography
                                                                variant="h5"
                                                                color="textSecondary"
                                                                component="p"
                                                            >
                                                                {getProjectTypeCount('TM')}
                                                            </Typography>
                                                            <Typography
                                                                variant="subtitle2"
                                                                color="textSecondary"
                                                                component="p"
                                                            >
                                                                {` Time & material`}
                                                            </Typography>
                                                        </ContentWrapper>
                                                    </Link>
                                                </Grid>
                                                <Grid item lg={12}>
                                                    <Link
                                                        to={{
                                                            pathname: '/home/projects',
                                                            state: { filterProjectType: 'FC' },
                                                        }}
                                                    >
                                                        <ContentWrapper>
                                                            <Typography
                                                                variant="h5"
                                                                color="textSecondary"
                                                                component="p"
                                                            >
                                                                {getProjectTypeCount('FC')}
                                                            </Typography>
                                                            <Typography
                                                                variant="subtitle2"
                                                                color="textSecondary"
                                                                component="p"
                                                            >
                                                                Fixed cost
                                                            </Typography>
                                                        </ContentWrapper>
                                                    </Link>
                                                </Grid>
                                            </Grid>
                                        </Grid>
                                        <Grid item lg={8} className={styles.projectSplitUpWrapper}>
                                            {technologies.map((technology: string) => {
                                                const count = get(
                                                    find(projectTechnologyCount, { skill: technology }),
                                                    'count',
                                                    0,
                                                );
                                                return (
                                                    <Link
                                                        to={{
                                                            pathname: '/home/projects',
                                                            state: { filterProjectTechnology: technology },
                                                        }}
                                                        key={technology}
                                                    >
                                                        <Typography variant="subtitle1" component="p">
                                                            {`${technology} (${count})`}
                                                        </Typography>
                                                        <ProgressBar
                                                            barColor={technologiesThemeColors[technology]}
                                                            value={(count / projectCount) * 100 || 0}
                                                            tooltip={`${count} / ${projectCount} projects`}
                                                        />
                                                    </Link>
                                                );
                                            })}
                                        </Grid>
                                    </Grid>
                                </ProjectsOverviewCardWrapper>
                            </Grid>
                        </Grid>
                    </GridWrapper>
                </Grid>
                <Divider light className={styles.separator} />
                <Grid container justify="space-evenly" direction="row" spacing={5}>
                    <Grid item xs={12} lg={5} className={styles.graphWrapper}>
                        <Bar data={barChartData} width={40} height={300} options={barChartOptions} />
                    </Grid>
                    <Grid item xs={12} lg={5} className={styles.graphWrapper}>
                        <Doughnut data={doughnutChartData} width={40} height={300} options={doughnutChartOptions} />
                    </Grid>
                </Grid>
            </Grid>
        </DashboardWrapper>
    );
};
export default Dashboard;

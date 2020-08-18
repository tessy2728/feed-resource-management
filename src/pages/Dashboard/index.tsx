import React, { useEffect, useMemo, useState, useRef } from 'react';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import { Bar, Doughnut } from 'react-chartjs-2';
import PersonIcon from '@material-ui/icons/Person';
import AssignmentIcon from '@material-ui/icons/Assignment';
import Select from '@material-ui/core/Select';
import MenuItem from '@material-ui/core/MenuItem';
import CircularProgress from '@material-ui/core/CircularProgress';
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
import { getDashboardData, getEmployeeSplitUp, getBenchedEmployeeSplitUp } from '../../slices/dashboardSlice';
import OverviewCard from './OverviewCard';
import ProgressBar from './ProgressBar';
import { colours as technologiesThemeColors, DESIGNATION_COLOR_MAP } from '../../core/config/tagColors';
import { DefaultStore } from '../../core/model/store.model';
import { ReactComponent as BillableIcon } from '../../assets/img/billable.svg';
import { ReactComponent as BenchedIcon } from '../../assets/img/benched.svg';
import { ReactComponent as ShadowIcon } from '../../assets/img/shadow.svg';
import { ReactComponent as BookedIcon } from '../../assets/img/booked.svg';
import { Roles } from '../../components/PrivateRoutes/roles';
import { history } from '../../core/helpers/history';

const dashboardColours = {
    shadow: {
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
    users: {
        primary: 'rgb(69, 73, 74)',
        light: 'rgb(69, 73, 74, 0.3)',
    },
    booked: {
        primary: 'rgb(97, 72, 171)',
        light: 'rgb(97, 72, 171, 0.3)',
    }
};

const section = {
    height: "100%",
    marginTop: -10,
  };

const lowerSection = {
    height: "100%",
    marginTop: -3,
}

const technologies = Object.keys(technologiesThemeColors);

const technologiesThemeArray = Object.values(technologiesThemeColors);

const designations = Object.keys(DESIGNATION_COLOR_MAP);

const designationsThemeArray = Object.values(DESIGNATION_COLOR_MAP);

const Dashboard = () => {
    const styles = useStyles({});

    const [chartFilters, setChartFilters] = useState({ employeesChart: 'skill', benchedEmployeesChart: 'skill' });

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getDashboardData());
    }, []);

    // TODO: load profile data to redux on initial page load
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');

    const totalUsers = useSelector((state: DefaultStore) => state.dashboard.totalUsers);

    const billableUserCount = useSelector((state: DefaultStore) => state.dashboard.billableUserCount);

    const bookedUserCount = useSelector((state: DefaultStore) => state.dashboard.bookedUserCount);

    const allocatedUserCount = useSelector((state: DefaultStore) => state.dashboard.allocatedUserCount);

    const projectTypeCount = useSelector((state: DefaultStore) => state.dashboard.projectTypeCount);

    const unallocatedUserCount = useSelector((state: DefaultStore) => state.dashboard.unallocatedUserCount);

    const shadowUserCount = useSelector((state: DefaultStore) => state.dashboard.shadowUserCount);

    const projectCount = useSelector((state: DefaultStore) => state.dashboard.projectCount);

    const upcomingProjectCount = useSelector((state: DefaultStore) => state.dashboard.upcomingProjectCount);

    const splittedAllocatedUserSkillCount = useSelector(
        (state: DefaultStore) => state.dashboard.splittedAllocatedUserSkillCount,
    );

    const splittedUnAllocatedUserSkillCount = useSelector(
        (state: DefaultStore) => state.dashboard.splittedUnAllocatedUserSkillCount,
    );

    const splittedUserSkillCount = useSelector((state: DefaultStore) => state.dashboard.splittedUserSkillCount);

    const projectTechnologyCount = useSelector((state: DefaultStore) => state.dashboard.projectTechnologyCount);

    const splittedUserDesignationCount = useSelector(
        (state: DefaultStore) => state.dashboard.splittedUserDesignationCount,
    );

    const benchedEmployeeDesignationCount = useSelector(
        (state: DefaultStore) => state.dashboard.benchedEmployeeDesignationCount,
    );

    const employeeSplitUpLoading = useSelector((state: DefaultStore) => state.dashboard.employeeSplitUpLoading);

    const benchedEmployeeSplitUpLoading = useSelector(
        (state: DefaultStore) => state.dashboard.benchedEmployeeSplitUpLoading,
    );

    const employeesChartOptions = useMemo(
        () => ({
            maintainAspectRatio: true,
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
            legend: {
                display: false,
            },
            events: ['click', 'mousemove'],
            onClick: (e, chart) => {
                const label = get(chart, [0, '_model', 'label']);
                if (label) {
                    const filterKey = chartFilters.employeesChart === 'skill' ? 'technologies' : 'designation';
                    history.push({ pathname: '/home/user-page', state: { [filterKey]: label } });
                }
            },
        }),
        [chartFilters.employeesChart],
    );

    const benchedEmployeesChartOptions = useMemo(
        () => ({
            cutoutPercentage: 70,
            maintainAspectRatio: true,
            legend: {
                position: 'left',
            },
            events: ['click', 'mousemove'],
            onClick: (e, chart) => {
                const label = get(chart, [0, '_model', 'label']);
                if (label) {
                    const filterKey = chartFilters.benchedEmployeesChart === 'skill' ? 'technologies' : 'designation';
                    history.push({
                        pathname: '/home/user-page',
                        state: { filterValue: 'unallocated', [filterKey]: label },
                    });
                }
            },
        }),
        [chartFilters.benchedEmployeesChart],
    );

    const getProcessedDataset = (base: Array<string> = [], rawData, filter, colors) => {
        const data: Array<number> = [],
            labels: Array<string> = [],
            backgroundColor: Array<string> = [];
        base.forEach((elem, index) => {
            const count = parseInt(get(find(rawData, { [filter]: elem }), 'count', 0));
            if (count) {
                data.push(count);
                labels.push(elem);
                backgroundColor.push(colors[index]);
            }
        });

        return { data, labels, backgroundColor };
    };

    const getEmployeeChartData = () => {
        let base: Array<string> = [],
            rawData = [],
            colors: Array<string> = [];
        switch (chartFilters.employeesChart) {
            case 'skill': {
                base = technologies;
                rawData = splittedUserSkillCount;
                colors = technologiesThemeArray;
                break;
            }
            case 'designation': {
                base = designations;
                rawData = splittedUserDesignationCount;
                colors = designationsThemeArray;
                break;
            }
        }
        const { data, labels, backgroundColor } = getProcessedDataset(
            base,
            rawData,
            chartFilters.employeesChart,
            colors,
        );
        return {
            labels,
            datasets: [
                {
                    backgroundColor,
                    barThickness: 20,
                    categoryPercentage: 0.4,
                    data,
                },
            ],
        };
    };

    const getBenchedEmployeeChartData = () => {
        let base: Array<string> = [],
            rawData = [],
            colors: Array<string> = [];
        switch (chartFilters.benchedEmployeesChart) {
            case 'skill': {
                base = technologies;
                rawData = splittedUnAllocatedUserSkillCount;
                colors = technologiesThemeArray;
                break;
            }
            case 'designation': {
                base = designations;
                rawData = benchedEmployeeDesignationCount;
                colors = designationsThemeArray;
                break;
            }
        }
        const { data, labels, backgroundColor } = getProcessedDataset(
            base,
            rawData,
            chartFilters.benchedEmployeesChart,
            colors,
        );
        return {
            datasets: [
                {
                    backgroundColor,
                    data,
                },
            ],
            // These labels appear in the legend and in the tooltips when hovering different arcs
            labels,
        };
    };

    const handleChartFilterChange = (e) => {
        setChartFilters({ ...chartFilters, [e.target.name]: e.target.value });
        switch (e.target.name) {
            case 'employeesChart':
                dispatch(getEmployeeSplitUp(e.target.value));
                break;
            case 'benchedEmployeesChart':
                dispatch(getBenchedEmployeeSplitUp(e.target.value));
                break;
        }
    };

    const getProjectTypeCount = (type: 'TM' | 'FC') => get(find(projectTypeCount, { projectType: type }), 'count', 0);

    const renderChartFilterOptions = (chart: 'employeesChart' | 'benchedEmployeesChart') => {
        const options = [
            { slug: 'skill', label: 'Skill' },
            { slug: 'designation', label: 'Designation' },
        ];
        return (
            <div>
                <Typography
                    variant="subtitle1"
                    component="span"
                    color="textSecondary"
                    className={styles.chartFilterText}
                >
                    By:
                </Typography>
                <span>
                    <Select value={chartFilters[chart]} onChange={handleChartFilterChange} label="Filter" name={chart}>
                        {options.map((option) => (
                            <MenuItem key={option.slug} value={option.slug}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </Select>
                </span>
            </div>
        );
    };

    // console.log(getEmployeeChartData());
    return (
        <DashboardWrapper>
            <Grid container direction="row" spacing={1} justify="space-evenly" alignItems="flex-start">
                <Grid item lg={5} xs={12}>
                    <Typography variant="subtitle1" color="textPrimary" component="p" className={styles.sectionHeader}>
                        Users
                    </Typography>
                    <GridWrapper>
                        <Grid container spacing={2} justify="flex-start">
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
                            {[Roles.Admin, Roles.Manager].includes(profileData.role) && (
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
                            )}

                            {/* only show benched data to Admin and manager */}
                            {[Roles.Admin, Roles.Manager].includes(profileData.role) && (
                                <Grid item xs={12} lg={6} style={section}>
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
                            {[Roles.Admin, Roles.Manager].includes(profileData.role) && (
                                <Grid item xs={12} lg={6} style={section}>
                                    <Link to={{ pathname: '/home/user-page', state: { filterValue: 'nonBillable' } }}>
                                        <OverviewCard
                                            title="Shadow"
                                            content={shadowUserCount}
                                            icon={
                                                <ShadowIcon
                                                    width={60}
                                                    height={60}
                                                    fill={dashboardColours.shadow.primary}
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
                            )}
                            {[Roles.Admin, Roles.Manager].includes(profileData.role) && (
                                <Grid container justify="center" style={lowerSection}>
                                <Grid item xs={12} lg={6}>
                                    <Link to={{ pathname: '/home/user-page', state: { filterValue: 'booked' } }}>
                                        <OverviewCard
                                            title="Booked"
                                            content={bookedUserCount}
                                            icon={
                                                <BookedIcon
                                                    width={60}
                                                    height={60}
                                                    fill={dashboardColours.booked.primary}
                                                />
                                            }
                                            subInfo={
                                                <ProgressBar
                                                    barColor={dashboardColours.booked.primary}
                                                    barBackgroungColor={dashboardColours.booked.light}
                                                    value={(bookedUserCount / totalUsers) * 100}
                                                    tooltip={`${bookedUserCount} / ${totalUsers} employess`}
                                                />
                                            }
                                        />
                                    </Link>
                                </Grid>
                                </Grid>
                            )}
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
                                    <Grid container spacing={5}>
                                        <Grid item lg={4} style={{ borderRight: '1px solid rgb(217,217,222)' }}>
                                            <Grid container direction="column" spacing={3}>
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
                                                <Grid item lg={12}>
                                                    <Link
                                                        to={{
                                                            pathname: '/home/projects',
                                                            state: { filterProjectType: 'upcoming' },
                                                        }}
                                                    >
                                                        <ContentWrapper>
                                                            <Typography
                                                                variant="h5"
                                                                color="textSecondary"
                                                                component="p"
                                                            >
                                                                {upcomingProjectCount}
                                                            </Typography>
                                                            <Typography
                                                                variant="subtitle2"
                                                                color="textSecondary"
                                                                component="p"
                                                            >
                                                                Upcoming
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
                    <Grid item xs={12} lg={5}>
                        <Typography
                            variant="subtitle1"
                            color="textPrimary"
                            component="p"
                            className={`${styles.sectionHeader} ${styles.chartHeader}`}
                        >
                            Employees
                        </Typography>
                        <Grid item className={styles.graphWrapper}>
                            <Grid container justify="flex-end" direction="row">
                                <Grid item>{renderChartFilterOptions('employeesChart')}</Grid>
                            </Grid>
                            {employeeSplitUpLoading ? (
                                <div className={styles.chartLoaderWrapper}>
                                    <CircularProgress />
                                </div>
                            ) : (
                                <Bar
                                    data={getEmployeeChartData()}
                                    width={40}
                                    height={20}
                                    options={employeesChartOptions}
                                />
                            )}
                        </Grid>
                    </Grid>
                    {[Roles.Admin, Roles.Manager].includes(profileData.role) && (
                        <Grid item xs={12} lg={5}>
                            <Typography
                                variant="subtitle1"
                                color="textPrimary"
                                component="p"
                                className={`${styles.sectionHeader} ${styles.chartHeader}`}
                            >
                                Benched Employees
                            </Typography>
                            <Grid item className={styles.graphWrapper}>
                                <Grid container justify="flex-end" direction="row" alignItems="center">
                                    <Grid item>{renderChartFilterOptions('benchedEmployeesChart')}</Grid>
                                </Grid>
                                {benchedEmployeeSplitUpLoading ? (
                                    <div className={styles.chartLoaderWrapper}>
                                        <CircularProgress />
                                    </div>
                                ) : (
                                    <Doughnut
                                        data={getBenchedEmployeeChartData()}
                                        width={40}
                                        height={20}
                                        options={benchedEmployeesChartOptions}
                                    />
                                )}
                            </Grid>
                        </Grid>
                    )}
                </Grid>
            </Grid>
        </DashboardWrapper>
    );
};

export default Dashboard;

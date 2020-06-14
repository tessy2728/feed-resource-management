import React, { useState, useEffect } from 'react';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import { Bar, Doughnut } from 'react-chartjs-2';
import PersonIcon from '@material-ui/icons/Person';
import PieChartIcon from '@material-ui/icons/PieChart';
import EventSeaticon from '@material-ui/icons/EventSeat';
import AssignmentIcon from '@material-ui/icons/Assignment';
import AssignmentTurnedInIcon from '@material-ui/icons/AssignmentTurnedIn';
import LinearProgress from '@material-ui/core/LinearProgress';
import { useDispatch, useSelector } from 'react-redux';
import { get, find } from 'lodash';

import { DashboardWrapper, GridWrapper, useStyles } from './DashboardStyle';
import { getDashboardData } from '../../slices/dashboardSlice';
import OverviewCard from './OverviewCard';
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
};

const doughnutChartOptions = {
    cutoutPercentage: 70,
    maintainAspectRatio: false,
    title: {
        display: true,
        text: 'Benched employees by skills',
    },
};

const Dashboard = () => {
    const styles = useStyles();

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

    const technologies = splittedUserSkillCount.map((elem: Record<any, string>) => elem.skill);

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
                label: 'Billable',
                backgroundColor: 'rgb(42, 157, 143, 0.4)',
                borderColor: 'rgb(42, 157, 143, 0.7)',
                borderWidth: '2',
                barThickness: 'flex',
                categoryPercentage: 0.4,
                data: allocatedCount,
            },
            {
                label: 'Unallocated',
                backgroundColor: 'rgb(239, 35, 60, 0.4)',
                borderColor: 'rgb(239, 35, 60, 0.7)',
                borderWidth: '2',
                barThickness: 'flex',
                categoryPercentage: 0.4,
                data: unallocatedCount,
            },
        ],
    };

    const doughnutChartData = {
        datasets: [
            {
                backgroundColor: [
                    'rgb(42, 157, 143, 0.4)',
                    'rgb(3, 4, 94, 0.4)',
                    'rgb(239, 35, 60, 0.4)',
                    'rgb(0, 150, 199, 0.4)',
                ],
                borderColor: [
                    'rgb(42, 157, 143, 0.7)',
                    'rgb(3, 4, 94, 0.7)',
                    'rgb(239, 35, 60, 0.7)',
                    'rgb(0, 150, 199, 0.7)',
                ],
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
                                <OverviewCard
                                    title="Users"
                                    content={totalUsers}
                                    icon={
                                        <PersonIcon
                                            style={{
                                                color: 'rgb(255, 190, 11)',
                                            }}
                                            className={styles.cardIcon}
                                        />
                                    }
                                    subInfo={
                                        <LinearProgress
                                            variant="determinate"
                                            style={{ width: '100%' }}
                                            classes={{
                                                barColorPrimary: styles.billableSparkLine,
                                                colorPrimary: styles.billableSparkLineBuffer,
                                            }}
                                            value={(allocatedUserCount / totalUsers) * 100}
                                        />
                                    }
                                />
                            </Grid>
                            <Grid item xs={12} lg={5}>
                                <OverviewCard
                                    title="Billable"
                                    content={allocatedUserCount}
                                    icon={
                                        <PieChartIcon
                                            style={{
                                                color: 'rgb(6, 214, 160)',
                                            }}
                                            className={styles.cardIcon}
                                        />
                                    }
                                />
                            </Grid>
                            <Grid item xs={12} lg={5}>
                                <OverviewCard
                                    title="Benched"
                                    content={unallocatedUserCount}
                                    icon={
                                        <EventSeaticon
                                            style={{
                                                color: 'rgb(230, 57, 70)',
                                            }}
                                            className={styles.cardIcon}
                                        />
                                    }
                                />
                            </Grid>
                            <Grid item xs={12} lg={5}>
                                <OverviewCard
                                    title="Shadow"
                                    content={shadowUserCount}
                                    icon={
                                        <EventSeaticon
                                            style={{
                                                color: 'rgb(230, 57, 70)',
                                            }}
                                            className={styles.cardIcon}
                                        />
                                    }
                                />
                            </Grid>
                        </Grid>
                    </GridWrapper>
                    <Divider light className={styles.separator} />
                    <Typography variant="subtitle1" color="textPrimary" component="p" className={styles.sectionHeader}>
                        Projects
                    </Typography>
                    <GridWrapper>
                        <Grid container spacing={4} justify="flex-start">
                            <Grid item xs={12} lg={5}>
                                <OverviewCard
                                    title="Active"
                                    content={projectCount}
                                    icon={
                                        <AssignmentIcon
                                            style={{
                                                color: 'rgb(49,50,123)',
                                            }}
                                            className={styles.cardIcon}
                                        />
                                    }
                                />
                            </Grid>
                            <Grid item xs={12} lg={5}>
                                <OverviewCard
                                    title="Closed"
                                    icon={
                                        <AssignmentTurnedInIcon
                                            style={{
                                                color: 'rgb(58,174,212)',
                                            }}
                                            className={styles.cardIcon}
                                        />
                                    }
                                    content="N/A"
                                />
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

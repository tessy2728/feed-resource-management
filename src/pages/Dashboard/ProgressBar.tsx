import React from 'react';
import LinearProgress from '@material-ui/core/LinearProgress';
import Tooltip from '@material-ui/core/Tooltip';

import { useStyles } from './DashboardStyle';

const ProgressBar = (props: Props) => {
    const styles = useStyles(props);
    return (
        <Tooltip title={props.tooltip || `${props.value}%`}>
            <LinearProgress
                variant="determinate"
                style={{ width: '100%' }}
                classes={{
                    barColorPrimary: styles.sparkLine,
                    colorPrimary: styles.sparkLineBackground,
                }}
                value={props.value}
            />
        </Tooltip>
    );
};

ProgressBar.defaultProps = {
    barColor: 'rgb(0, 0, 0)',
    barBackgroungColor: 'rgb(0, 0, 0, 0.1)',
};

type Props = {
    value: number;
    barColor?: string;
    barBackgroungColor?: string;
    tooltip?: string;
}
export default ProgressBar;

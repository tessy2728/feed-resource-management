import React from 'react';
import Typography from '@material-ui/core/Typography';
import SettingsIcon from '@material-ui/icons/Settings';

import { OverviewCardWrapper, MainContentWrapper, ContentWrapper } from './DashboardStyle';

const OverviewCard = (props: Props) => {
    return (
        <OverviewCardWrapper>
            <MainContentWrapper>
                {props.icon}
                <ContentWrapper>
                    <Typography variant="h4" color="textSecondary" component="p">
                        {props.content}
                    </Typography>
                    <Typography variant="subtitle1" color="textSecondary" component="p">
                        {props.title}
                    </Typography>
                </ContentWrapper>
            </MainContentWrapper>
            {props.subInfo && props.subInfo}
        </OverviewCardWrapper>
    );
};

OverviewCard.defaultProps = {
    icon: <SettingsIcon style={{ fontSize: 60 }} />,
};

interface Props {
    icon: React.ReactNode;
    content: string | number;
    title: string;
    subInfo?: React.ReactNode;
}

export default OverviewCard;

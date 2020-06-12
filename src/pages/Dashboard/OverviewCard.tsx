import React from 'react';
import Typography from '@material-ui/core/Typography';
import SettingsIcon from '@material-ui/icons/Settings';

import { OverviewCardWrapper, ContentWrapper } from './DashboardStyle';

const OverviewCard = (props) => {
    // const handleExpandClick = () => {
    //     setExpanded(!expanded);
    // };

    return (
        <OverviewCardWrapper>
            {props.icon}
            {/* <CardHeader title={props.title} subheader={props.subheader} />
            <CardContent> */}
            <ContentWrapper>
                <Typography variant="h4" color="textSecondary" component="p">
                    {props.content}
                </Typography>
                <Typography variant="subtitle1" color="textSecondary" component="p">
                    {props.title}
                </Typography>
            </ContentWrapper>
            {/* </CardContent> */}
            {/* {props.expandable && (
                <>
                    <CardActions disableSpacing>
                        <IconButton
                            // className={clsx(classes.expand, {
                            //     [classes.expandOpen]: expanded,
                            // })}
                            onClick={handleExpandClick}
                            aria-expanded={expanded}
                            aria-label="show more"
                        >
                            <ExpandMoreIcon />
                        </IconButton>
                    </CardActions>
                    <Collapse in={expanded} timeout="auto" unmountOnExit>
                        <CardContent>
                            <Typography paragraph>60 Engineers</Typography>
                            <Typography paragraph>5 Lead Engineers</Typography>
                            <Typography paragraph>5 Architects</Typography>
                        </CardContent>
                    </Collapse>
                </>
            )} */}
        </OverviewCardWrapper>
    );
};

OverviewCard.defaultProps = {
    icon: <SettingsIcon style={{ fontSize: 60 }} />,
};

export default OverviewCard;

import React, { useRef } from 'react';
import Button from '@material-ui/core/Button';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';
import { ButtonToolbar } from '../CalendarStyle';
import { navigateLabels, viewLabels } from '../../../core/config/constants';

export const CustomToolbar = (props) => {
    // const viewState = useRef('');
    const navigate = (action: string) => {
        console.log(action);
        props.onNavigate(action);
    };
    const view = (action) => {
        props.onView(action);
    };
    const goToMonthView = () => {
        props.onView('month');
        // props.viewState = 'month';
    };
    return (
        <ButtonToolbar>
            <div className="rbc-toolbar">
                <span className="rbc-btn-group">
                    <Button onClick={() => navigate(navigateLabels.TODAY)}>Today</Button>
                    {/* <Button onClick={() => navigate(navigateLabels.PREVIOUS)}> */}
                    <ChevronLeftIcon onClick={() => navigate(navigateLabels.PREVIOUS)} />
                    {/* </Button>

                    <Button onClick={() => navigate(navigateLabels.NEXT)}> */}
                    <ChevronRightIcon onClick={() => navigate(navigateLabels.NEXT)} />
                    {/* </Button> */}
                </span>
                <span className="rbc-toolbar-label">{props.label}</span>
                <span className="rbc-btn-group">
                    <button type="button" onClick={goToMonthView}>
                        Month
                    </button>
                    <button type="button" onClick={() => view(viewLabels.WEEK)}>
                        Week
                    </button>
                    <button type="button" onClick={() => view(viewLabels.DAY)}>
                        Day
                    </button>
                    <button type="button" onClick={() => view(viewLabels.AGENDA)}>
                        Agenda
                    </button>
                </span>
            </div>
        </ButtonToolbar>
    );
};

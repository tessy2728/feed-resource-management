import React from 'react';
import moment from 'moment';

import { MainContainer } from './style';

import AccountBoxIcon from '@material-ui/icons/AccountBox';
import TodayIcon from '@material-ui/icons/Today';
import QuestionAnswerRoundedIcon from '@material-ui/icons/QuestionAnswerRounded';

import { colours } from '../../../core/utils/tagColors';

interface ComponentDetailsProps {
    initialState: any;
    toggleDialogBox: Function;
}

const sortObjectByCreatedAt = (obj) => {
    return obj.slice().sort((a, b) => (a.createdAt > b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0));
};

const ComponentDetails = (props: ComponentDetailsProps) => {
    const sortedNotes = sortObjectByCreatedAt(props.initialState.notes);

    return (
        <MainContainer>
            <div className="detail-container">
                <div className="content-container">
                    <div className="title-container">
                        <div className="name mb-2">{props.initialState.name}</div>
                        <div className="status-container mt-1">
                            <div className="owner-name">
                                <AccountBoxIcon />
                                <span className="pl-2">{props.initialState.owner.fullName}</span>
                            </div>
                            <div
                                className="status ml-1"
                                style={{
                                    color: '#569096',
                                }}
                            >
                                {props.initialState.status}
                            </div>
                        </div>
                        <div className="status-container">
                            <div>
                                <TodayIcon />
                                <div className="date">{moment(props.initialState.startDate).format('DD-MMM-YYYY')}</div>
                            </div>
                            {['Code review', 'QAT'].includes(props.initialState.status) ||
                            props.initialState.assignee.fullName !== props.initialState.owner.fullName ? (
                                <div>
                                    <div className="owner-name">
                                        <AccountBoxIcon />
                                        <span className="pl-2">{props.initialState.assignee.fullName} </span>
                                    </div>{' '}
                                </div>
                            ) : null}
                        </div>

                        <div
                            className="skills technology mb-2"
                            style={{
                                backgroundColor: colours[props.initialState.technology],
                            }}
                        >
                            {props.initialState.technology}
                        </div>
                    </div>
                    <div className="description mt-2 mb-3">{props.initialState.description}</div>

                    <div>
                        Documentation:{' '}
                        {props.initialState.documentationUrl ? (
                            <a href={props.initialState.documentationUrl} className="link" target="_blank">
                                {props.initialState.documentationUrl}
                            </a>
                        ) : (
                            '-'
                        )}
                    </div>
                    <div>
                        Repository:{' '}
                        {props.initialState.repoUrl ? (
                            <a href={props.initialState.repoUrl} className="link" target="_blank">
                                {props.initialState.repoUrl}
                            </a>
                        ) : (
                            '-'
                        )}
                    </div>
                    <div>
                        NPM Package:{' '}
                        {props.initialState.npmUrl ? (
                            <a href={props.initialState.npmUrl} className="link" target="_blank">
                                {props.initialState.npmUrl}
                            </a>
                        ) : (
                            '-'
                        )}
                    </div>
                </div>
                <div className="notes-container pl-2">
                    <div className="notes mb-2" style={{ color: '#4d7ca1' }}>
                        Notes:
                    </div>
                    {sortedNotes.map((note, index) => {
                        return (
                            <div key={index} className="notes-wrapper mb-3">
                                <div className="date">
                                    <QuestionAnswerRoundedIcon className="notesIcon" />
                                    {moment(note.createdAt).format('DD/MM/YY')}:
                                </div>
                                <div>{note.note}</div>
                                <div className="date" style={{ color: 'darkslategray' }}>
                                    Updated by: {note.createdBy.fullName}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </MainContainer>
    );
};

export default ComponentDetails;

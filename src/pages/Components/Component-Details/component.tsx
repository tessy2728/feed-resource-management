import React from 'react';
import moment from 'moment';

import { MainContainer } from './style';

import Table from '@material-ui/core/Table';
import Paper from '@material-ui/core/Paper';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableRow from '@material-ui/core/TableRow';
import AccountBoxIcon from '@material-ui/icons/AccountBox';
import TodayIcon from '@material-ui/icons/Today';
import QuestionAnswerRoundedIcon from '@material-ui/icons/QuestionAnswerRounded';

import { colours } from '../../../core/config/tagColors';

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
                        <div className="name mb-3">{props.initialState.name}</div>
                        <div className="status-container mt-1">
                            <div>
                                <TodayIcon />
                                <div className="icon-detail pl-2">
                                    {moment(props.initialState.startDate).format('DD-MMM-YYYY')}
                                </div>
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
                            <div className="icon-detail">
                                <AccountBoxIcon />
                                <span className="pl-2">{props.initialState.owner.fullName}</span>
                            </div>
                            {['Code review', 'QAT'].includes(props.initialState.status) ||
                            props.initialState.assignee.fullName !== props.initialState.owner.fullName ? (
                                <div>
                                    <div className="icon-detail">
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

                    <TableContainer component={Paper}>
                        <Table stickyHeader aria-label="custom pagination table">
                            <TableBody>
                                <TableRow key={1}>
                                    <TableCell className={'table-cell '} key={1}>
                                        Documentation
                                    </TableCell>
                                    <TableCell className={'table-cell '} key={1}>
                                        {props.initialState.documentationUrl ? (
                                            <a
                                                href={props.initialState.documentationUrl}
                                                className="link"
                                                rel="noopener noreferrer"
                                                target="_blank"
                                            >
                                                View
                                            </a>
                                        ) : (
                                            '-'
                                        )}
                                    </TableCell>
                                </TableRow>
                                <TableRow key={2}>
                                    <TableCell className={'table-cell '} key={1}>
                                        Code Repository
                                    </TableCell>
                                    <TableCell className={'table-cell '} key={1}>
                                        {props.initialState.repoUrl ? (
                                            <a
                                                href={props.initialState.repoUrl}
                                                className="link"
                                                rel="noopener noreferrer"
                                                target="_blank"
                                            >
                                                View
                                            </a>
                                        ) : (
                                            '-'
                                        )}
                                    </TableCell>
                                </TableRow>
                                <TableRow key={3}>
                                    <TableCell className={'table-cell '} key={1}>
                                        NPM Package
                                    </TableCell>
                                    <TableCell className={'table-cell '} key={1}>
                                        {props.initialState.npmUrl ? (
                                            <a
                                                href={props.initialState.npmUrl}
                                                className="link"
                                                rel="noopener noreferrer"
                                                target="_blank"
                                            >
                                                View
                                            </a>
                                        ) : (
                                            '-'
                                        )}
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
                <div className="notes-container pl-2">
                    <div className="notes mb-3" style={{ color: '#4d7ca1' }}>
                        Notes:
                    </div>
                    {sortedNotes.length ? (
                        sortedNotes.map((note, index) => {
                            return (
                                <div key={index} className="notes-wrapper mb-2 pb-2">
                                    <div className="date">
                                        <QuestionAnswerRoundedIcon className="notesIcon" />
                                        {moment(note.createdAt).format('DD/MM/YY hh:mm A')}:
                                    </div>
                                    <div>{note.note}</div>
                                    <div className="date" style={{ color: 'darkslategray' }}>
                                        Updated by: {note.createdBy.fullName}
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="date">No notes added.</div>
                    )}
                </div>
            </div>
        </MainContainer>
    );
};

export default ComponentDetails;

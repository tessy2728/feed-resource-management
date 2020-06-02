import React, { useMemo } from 'react';
import { makeStyles, useTheme, Theme, createStyles } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableFooter from '@material-ui/core/TableFooter';
import TablePagination from '@material-ui/core/TablePagination';
import TableRow from '@material-ui/core/TableRow';
import Paper from '@material-ui/core/Paper';
import IconButton from '@material-ui/core/IconButton';
import FirstPageIcon from '@material-ui/icons/FirstPage';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import LastPageIcon from '@material-ui/icons/LastPage';
import { TableHead } from '@material-ui/core';
import { useSelector, useDispatch } from 'react-redux';
import { DefaultStore } from '../../core/model/store.model';
import EditIcon from '@material-ui/icons/Edit';
import DeleteIcon from '@material-ui/icons/Delete';
import { listUserfuntion } from '../../slices/addUserSlice';

const useStyles1 = makeStyles((theme: Theme) =>
    createStyles({
        root: {
            flexShrink: 0,
            marginLeft: theme.spacing(2.5),
        },
    }),
);

interface TablePaginationActionsProps {
    count: number;
    page: number;
    rowsPerPage: number;
    onChangePage: (event: React.MouseEvent<HTMLButtonElement>, newPage: number) => void;
}

const TablePaginationActions = (props: TablePaginationActionsProps) => {
    const classes = useStyles1();
    const theme = useTheme();
    
    const { count, page, rowsPerPage, onChangePage } = props;

    const handleFirstPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onChangePage(event, 0);
    };

    const handleBackButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onChangePage(event, page - 1);
    };

    const handleNextButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onChangePage(event, page + 1);
    };

    const handleLastPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onChangePage(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
    };

    return (
        <div className={classes.root}>
            <IconButton onClick={handleBackButtonClick} disabled={page === 0} aria-label="previous page">
                {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
            </IconButton>
            <IconButton
                onClick={handleNextButtonClick}
                disabled={page >= Math.ceil(count / rowsPerPage) - 1}
                aria-label="next page"
            >
                {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
            </IconButton>
        </div>
    );
}

const createData = (id: string, projectName: string, projectType: string, createdBy: string) => {
    return { id, projectName, projectType, createdBy };
};

const useStyles2 = makeStyles({
    table: {
        minWidth: 500,
    },
    btn_icon: {
        padding: '5px',
        backgroundColor: 'transparent',
        outline: 'none',
    },
});

const CustomPaginationActionsTable = (props) => {
    const projectsList = useSelector((state: DefaultStore) => state.projectCrud.projects);
    const totalCount = useSelector((state: DefaultStore) => state.projectCrud.count);
    let rows = [];
    if (projectsList.length > 0) {
        rows = projectsList.map((item) =>
            createData(item.id, item.projectName, item.projectType, item.createdBy.fullName),
        );
    }
    const classes = useStyles2();
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);

    const emptyRows = rowsPerPage - Math.min(rowsPerPage, rows.length - page * rowsPerPage);

    const handleChangePage = (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    let pagination: any = null;
    if (projectsList.length > 0) {
        pagination = (
            <TablePagination
                rowsPerPageOptions={[]}
                count={totalCount ? totalCount: 0}
                rowsPerPage={rowsPerPage}
                page={page}
                SelectProps={{
                    inputProps: { 'aria-label': 'rows per page' },
                    native: true,
                }}
                onChangePage={handleChangePage}
                onChangeRowsPerPage={handleChangeRowsPerPage}
                ActionsComponent={TablePaginationActions}
            />
        );
    }

    let table: any = null;
    if (projectsList.length > 0) {
        table = (
            <TableContainer component={Paper}>
                <Table className={classes.table} aria-label="custom pagination table">
                    <TableHead>
                        <TableRow>
                            <TableCell className="table-header" align="left">Name</TableCell>
                            <TableCell className="table-header" align="left">Type</TableCell>
                            <TableCell className="table-header" align="left">Created By</TableCell>
                            <TableCell className="table-header" align="left">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(rowsPerPage > 0 && rows.length > 0
                            ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            : rows
                        ).map((row: any) => (
                            <TableRow key={row.id}>
                                <TableCell className="table-cell" component="th" scope="row">
                                    {row.projectName}
                                </TableCell>
                                <TableCell className="table-cell">{row.projectType === 'TM' ? 'Time & Material': 'Fixed Cost'}</TableCell>
                                <TableCell className="table-cell">{row.createdBy}</TableCell>
                                <TableCell className="table-cell">
                                    <button
                                        type="button"
                                        className={classes.btn_icon + ' btn-mini-primary'}
                                        onClick={() => props.editModal(row)}
                                    >
                                        <EditIcon className="editIcon"></EditIcon>
                                    </button>
                                    <button type="button" className={classes.btn_icon + ' btn-mini-secondary'}
                                    onClick={() => props.deleteModal(row)}>
                                        <DeleteIcon className="deleteIcon"></DeleteIcon>
                                    </button>
                                </TableCell>
                            </TableRow>
                        ))}
                        {emptyRows > 0 && (
                            <TableRow style={{ height: 53 * emptyRows }}>
                                <TableCell colSpan={6} />
                            </TableRow>
                        )}
                    </TableBody>
                    <TableFooter>
                        <TableRow>{pagination}</TableRow>
                    </TableFooter>
                </Table>
            </TableContainer>
        );
    }

    return table;
};

export default CustomPaginationActionsTable;

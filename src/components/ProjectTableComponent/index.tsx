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
    const dispatch = useDispatch();
    const usersList = useSelector((state: DefaultStore) => state.userCrud.users);

    const { count, page, rowsPerPage, onChangePage } = props;

    const handleFirstPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onChangePage(event, 0);
    };

    const handleBackButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onChangePage(event, page - 1);
        // const userList = dispatch(listUserfuntion('user/list?limit=2&skip=' + (page - 1) * 2));
    };

    const handleNextButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onChangePage(event, page + 1);
        if (usersList.length < count) {
            dispatch(listUserfuntion('user/list?limit=10&skip=' + (page + 1) * 10));
        }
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
};

const createData = (id: string, qbId: string, fullName: string, email: string, designation: string, roleName: string, role: string) => {
    return { id, qbId, fullName, email, designation, roleName, role };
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
    const usersList = useSelector((state: DefaultStore) => state.userCrud.users);
    const totalCount = useSelector((state: DefaultStore) => state.userCrud.count);
    let rows = [];
    if (usersList.length > 0) {
        rows = usersList.map((item) =>
            createData(
                item.id,
                item.qbId,
                item.fullName,
                item.email,
                item.designation,
                item.roles.length > 0 ? item.roles[0].role.roleName : '',
                item.roles.length > 0 ? item.roles[0].role.roleCode : '',
            ),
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
    if (usersList.length > 0) {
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
    if (usersList.length > 0) {
        table = (
            <TableContainer component={Paper}>
                <Table className={classes.table} aria-label="custom pagination table">
                    <TableHead>
                        <TableRow>
                            <TableCell className="table-header">Id</TableCell>
                            <TableCell className="table-header" align="left">
                                Name
                            </TableCell>
                            <TableCell className="table-header" align="left">
                                Email
                            </TableCell>
                            <TableCell className="table-header" align="left">
                                Designation
                            </TableCell>
                            <TableCell className="table-header" align="left">
                                Role
                            </TableCell>
                            <TableCell className="table-header" align="left">
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(rowsPerPage > 0 && rows.length > 0
                            ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            : rows
                        ).map((row: any) => (
                            <TableRow key={row.id}>
                                <TableCell className="table-cell" component="th" scope="row">
                                    {row.qbId}
                                </TableCell>
                                <TableCell className="table-cell">{row.fullName}</TableCell>
                                <TableCell className="table-cell">{row.email}</TableCell>
                                <TableCell className="table-cell">{row.designation}</TableCell>
                                <TableCell className="table-cell">{row.roleName}</TableCell>
                                <TableCell className="table-cell">
                                    <button
                                        type="button"
                                        className={classes.btn_icon + ' btn-mini-primary'}
                                        onClick={() => props.editModal(row)}
                                    >
                                        <EditIcon className="editIcon"></EditIcon>
                                    </button>
                                    <button
                                        type="button"
                                        className={classes.btn_icon + ' btn-mini-secondary'}
                                        onClick={() => props.deleteModal(row)}
                                    >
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

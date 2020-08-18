import React, { useMemo, useEffect } from 'react';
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
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import { TableHead, Menu, MenuItem } from '@material-ui/core';
import EditIcon from '@material-ui/icons/Edit';
import DeleteIcon from '@material-ui/icons/Delete';
import AddIcon from '@material-ui/icons/Add';
import InfoIcon from '@material-ui/icons/Info';
import { Roles } from '../PrivateRoutes/roles';
import { colours } from '../../core/config/tagColors';
import { PaginationConstant } from '../../core/utils/paginationConstant';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import { Layout } from './style';
import TableSortLabel from '@material-ui/core/TableSortLabel';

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
    onChangePage: (event: React.MouseEvent<HTMLButtonElement>, newPage: number, front?: boolean) => void;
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
        // const userList = dispatch(listUserfuntion('user/list?limit=2&skip=' + (page - 1) * 2));
    };

    const handleNextButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onChangePage(event, page + 1, true);
        // if (usersList.length < count) {
        //     dispatch(listUserfuntion('user/list?limit=10&skip=' + (page + 1) * 10));
        // }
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
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');
    const currentUser = profileData.role;
    const accesibleRoles = [Roles.Admin, Roles.Manager];
    const [showButtons, setShowButtons] = React.useState(true);
    const totalCount = props.totalCount;
    const classes = useStyles2();
    const { page, setPage, tableData } = props;
    const [rowsPerPage, setRowsPerPage] = React.useState(props.paginationConstant || PaginationConstant.user);
    const emptyRows = rowsPerPage - Math.min(rowsPerPage, tableData.length - page * rowsPerPage);
    const rows =
        rowsPerPage > 0 && tableData.length > 0
            ? tableData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            : tableData;
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [id, setId] = React.useState('');

    useEffect(() => {
        if (accesibleRoles.indexOf(currentUser) === -1) {
            setShowButtons(false);
        }
    }, []);

    useEffect(() => {
        if (!props.page) {
            setPage(0);
        }
    });

    const handleChangePage = (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number, front?: boolean) => {
        setPage(newPage);
        if (front) {
            props.changePage(newPage);
        }
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setRowsPerPage(parseInt(event.target.value, PaginationConstant.user));
        setPage(0);
    };

    const handleClick = (event, id) => {
        setId(id);
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setId('');
        setAnchorEl(null);
    };

    let pagination: any = null;
    if (rows.length > 0) {
        pagination = (
            <TablePagination
                rowsPerPageOptions={[]}
                count={totalCount ? totalCount : 0}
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
    table = (
        <Layout>
            <TableContainer className="table-content" component={Paper}>
                <Table stickyHeader className={classes.table} aria-label="custom pagination table">
                    <TableHead>
                        <TableRow>
                            {props.tableheader.map((item) => {
                                return (
                                    <TableCell className="table-header" key={item.label}>
                                        {item.label}
                                        {/* {item.label === 'Days in Bench' ? (
                                            <TableSortLabel
                                                direction={orderBy === item.key ? order : 'asc'}
                                                onClick={props.sortClicked(item.label)}
                                            >
                                                {item.label}
                                                {orderBy === item.label ? (
                                                    <span>
                                                        {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                                                    </span>
                                                ) : null}
                                            </TableSortLabel>
                                        ) : (
                                            item.label
                                        )} */}
                                    </TableCell>
                                );
                            })}
                            <TableCell className="table-header" align="left">
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.length > 0 ? (
                            rows.map((row: any) => {
                                let actions = (
                                    <div>
                                        {props.isUser ? (
                                            <>
                                                <div className="large-devices">
                                                    {showButtons ? (
                                                        <button
                                                            type="button"
                                                            title="Add to Project"
                                                            className={classes.btn_icon + ' btn-mini-primary'}
                                                            onClick={() => props.addProject(row)}
                                                        >
                                                            <AddIcon className="editIcon"></AddIcon>
                                                        </button>
                                                    ) : null}
                                                    <button
                                                        type="button"
                                                        title="User Detail"
                                                        className={classes.btn_icon + ' btn-mini-info'}
                                                        onClick={() => props.gotoDetails(row)}
                                                    >
                                                        <InfoIcon className="deleteIcon"></InfoIcon>
                                                    </button>
                                                    {showButtons ? (
                                                        <button
                                                            type="button"
                                                            className={classes.btn_icon + ' btn-mini-primary'}
                                                            onClick={() => props.editModal(row)}
                                                        >
                                                            <EditIcon className="editIcon"></EditIcon>
                                                        </button>
                                                    ) : null}
                                                    {showButtons ? (
                                                        <button
                                                            type="button"
                                                            className={classes.btn_icon + ' btn-mini-secondary'}
                                                            onClick={() => props.deleteModal(row)}
                                                        >
                                                            <DeleteIcon className="deleteIcon"></DeleteIcon>
                                                        </button>
                                                    ) : null}
                                                </div>

                                                <div className="small-device">
                                                    <MoreVertIcon
                                                        onClick={(event) => handleClick(event, row.id)}
                                                        style={{ cursor: 'pointer' }}
                                                    ></MoreVertIcon>
                                                    <Menu
                                                        id="simple-menu"
                                                        anchorEl={anchorEl}
                                                        keepMounted
                                                        open={id === row.id}
                                                        onClose={handleClose}
                                                        className="menu"
                                                    >
                                                        {showButtons ? (
                                                            <MenuItem
                                                                onClick={() => {
                                                                    handleClose();
                                                                    props.addProject(row);
                                                                }}
                                                            >
                                                                Assign to Project
                                                            </MenuItem>
                                                        ) : null}
                                                        {showButtons ? (
                                                            <MenuItem
                                                                onClick={() => {
                                                                    handleClose();
                                                                    props.editModal(row);
                                                                }}
                                                            >
                                                                Edit
                                                            </MenuItem>
                                                        ) : null}
                                                        <MenuItem
                                                            onClick={() => {
                                                                handleClose();
                                                                props.gotoDetails(row);
                                                            }}
                                                        >
                                                            Details
                                                        </MenuItem>
                                                        {showButtons ? (
                                                            <MenuItem
                                                                onClick={() => {
                                                                    handleClose();
                                                                    props.deleteModal(row);
                                                                }}
                                                            >
                                                                Delete
                                                            </MenuItem>
                                                        ) : null}
                                                    </Menu>
                                                </div>
                                            </>
                                        ) : null}
                                        {/* {props.isUser ? (

                                        ) : null} */}

                                        {/* {props.isUser ? (
                                    ) : null}
                                    {showButtons ? (
                                    ) : null} */}
                                        {props.isProject ? (
                                            <>
                                                {showButtons ? (
                                                    <button
                                                        type="button"
                                                        className={classes.btn_icon + ' btn-mini-primary'}
                                                        onClick={() => props.editModal(row)}
                                                    >
                                                        <EditIcon className="editIcon"></EditIcon>
                                                    </button>
                                                ) : null}
                                                {!showButtons ? (
                                                    <button
                                                        type="button"
                                                        className={classes.btn_icon + ' btn-mini-info'}
                                                        onClick={() => props.editModal(row, true)}
                                                    >
                                                        <InfoIcon className="deleteIcon"></InfoIcon>
                                                    </button>
                                                ) : null}
                                                {showButtons ? (
                                                    <button
                                                        type="button"
                                                        className={classes.btn_icon + ' btn-mini-secondary'}
                                                        onClick={() => props.deleteModal(row)}
                                                    >
                                                        <DeleteIcon className="deleteIcon"></DeleteIcon>
                                                    </button>
                                                ) : null}
                                            </>
                                        ) : null}
                                        {props.isComponent ? (
                                            <>
                                                <div className="large-devices">
                                                    <button
                                                        type="button"
                                                        title="View Details"
                                                        className={classes.btn_icon + ' btn-mini-info'}
                                                        onClick={() => props.gotoDetails && props.gotoDetails(row)}
                                                    >
                                                        <InfoIcon className="deleteIcon"></InfoIcon>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        title="Add Notes"
                                                        className={classes.btn_icon + ' btn-mini-primary'}
                                                        onClick={() => props.addNotes(row)}
                                                    >
                                                        <AddIcon className="editIcon"></AddIcon>
                                                    </button>
                                                    {showButtons ||
                                                    row.owner.email === profileData.email ||
                                                    row.assignee.email === profileData.email ? (
                                                        <button
                                                            title="Edit"
                                                            type="button"
                                                            className={classes.btn_icon + ' btn-mini-primary'}
                                                            onClick={() => props.editModal(row)}
                                                        >
                                                            <EditIcon className="editIcon"></EditIcon>
                                                        </button>
                                                    ) : null}
                                                    {showButtons ||
                                                    row.owner.email === profileData.email ||
                                                    row.assignee.email === profileData.email ? (
                                                        <button
                                                            title="Delete"
                                                            type="button"
                                                            className={classes.btn_icon + ' btn-mini-secondary'}
                                                            onClick={() => props.deleteModal(row)}
                                                        >
                                                            <DeleteIcon className="deleteIcon"></DeleteIcon>
                                                        </button>
                                                    ) : null}
                                                </div>

                                                <div className="small-device">
                                                    <MoreVertIcon
                                                        onClick={(event) => handleClick(event, row.id)}
                                                        style={{ cursor: 'pointer' }}
                                                    ></MoreVertIcon>
                                                    <Menu
                                                        id="simple-menu"
                                                        anchorEl={anchorEl}
                                                        keepMounted
                                                        open={id === row.id}
                                                        onClose={handleClose}
                                                        className="menu"
                                                    >
                                                        <MenuItem
                                                            onClick={() => {
                                                                handleClose();
                                                                props.gotoDetails && props.gotoDetails(row);
                                                            }}
                                                        >
                                                            View Details
                                                        </MenuItem>
                                                        <MenuItem
                                                            onClick={() => {
                                                                handleClose();
                                                                props.addNotes(row);
                                                            }}
                                                        >
                                                            Add Notes
                                                        </MenuItem>
                                                        {showButtons ||
                                                        row.owner.email === profileData.email ||
                                                        row.assignee.email === profileData.email ? (
                                                            <MenuItem
                                                                onClick={() => {
                                                                    handleClose();
                                                                    props.editModal(row);
                                                                }}
                                                            >
                                                                Edit
                                                            </MenuItem>
                                                        ) : null}
                                                        {showButtons ||
                                                        row.owner.email === profileData.email ||
                                                        row.assignee.email === profileData.email ? (
                                                            <MenuItem
                                                                onClick={() => {
                                                                    handleClose();
                                                                    props.deleteModal(row);
                                                                }}
                                                            >
                                                                Delete
                                                            </MenuItem>
                                                        ) : null}
                                                    </Menu>
                                                </div>
                                            </>
                                        ) : null}
                                    </div>
                                );
                                return (
                                    <TableRow key={row.id}>
                                        {props.tableheader.map((itemHeader, index) => {
                                            let cellData = '';
                                            if (itemHeader.label === 'Owner') {
                                                cellData = row[itemHeader.key].fullName;
                                            } else {
                                                cellData = row[itemHeader.key];
                                            }
                                            return (
                                                <TableCell
                                                    className={
                                                        'table-cell ' +
                                                        (itemHeader.label === 'No of Employees' ? 'text-center' : '')
                                                    }
                                                    key={`${row.id} ${String(index)}`}
                                                >
                                                    {' '}
                                                    {itemHeader.label === 'Technologies' ? (
                                                        row[itemHeader.key].split(',').map((item, index) => {
                                                            return (
                                                                <span
                                                                    key={index}
                                                                    className="skills"
                                                                    style={{
                                                                        marginLeft: '3px',
                                                                        backgroundColor: colours[item],
                                                                    }}
                                                                >
                                                                    {item}
                                                                </span>
                                                            );
                                                        })
                                                    ) : itemHeader.label === 'Technology' ? (
                                                        <span
                                                            key={index}
                                                            className="skills"
                                                            style={{
                                                                marginLeft: '3px',
                                                                backgroundColor: colours[row[itemHeader.key].tag],
                                                            }}
                                                        >
                                                            {row[itemHeader.key].tag}
                                                        </span>
                                                    ) : (
                                                        cellData
                                                    )}
                                                </TableCell>
                                            );
                                        })}
                                        <TableCell className="table-cell actions">{actions}</TableCell>
                                    </TableRow>
                                );
                            })
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="no-data-para">
                                    No data available
                                </TableCell>
                            </TableRow>
                        )}
                        {/* {emptyRows > 0 && (
                        <TableRow style={{ height: 53 * emptyRows }}>
                            <TableCell colSpan={6} />
                        </TableRow>
                    )} */}
                    </TableBody>
                    <TableFooter>
                        <TableRow>{pagination}</TableRow>
                    </TableFooter>
                </Table>
            </TableContainer>
        </Layout>
    );

    return table;
};

export default CustomPaginationActionsTable;

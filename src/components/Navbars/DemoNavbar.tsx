import React from 'react';
import Button from '@material-ui/core/Button';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import { MainContainer } from './Styles';
import KeyboardArrowDownIcon from '@material-ui/icons/KeyboardArrowDown';
import { useDispatch } from 'react-redux';
import { logoutEvent } from '../../slices/authSlice';
import DehazeIcon from '@material-ui/icons/Dehaze';


const SimpleMenu = (props) => {
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');
    let imageUrl = profileData.picture;
    let fullName = profileData.name;
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const dispatch = useDispatch();

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const logout = () => {
        dispatch(logoutEvent());
    };

    return (
        <MainContainer>
            <div className="navbar-container">
            <DehazeIcon className="dehaze-icon" onClick={props.handleClick}></DehazeIcon>
                <div className="dropdown-container">
                    <div className="image-container">
                        <img src={imageUrl} alt="Profile" />
                    </div>
                    <div className="name-container" onClick={handleClick}>
                        {fullName}
                        <KeyboardArrowDownIcon className="caret-icon"></KeyboardArrowDownIcon>
                    </div>
                </div>
                <Menu id="simple-menu" anchorEl={anchorEl} keepMounted open={Boolean(anchorEl)} onClose={handleClose}>
                    <MenuItem onClick={handleClose}>Profile</MenuItem>
                    <MenuItem
                        onClick={() => {
                            handleClose();
                            logout();
                        }}
                    >
                        Logout
                    </MenuItem>
                </Menu>
            </div>
        </MainContainer>
    );
};

export default SimpleMenu;

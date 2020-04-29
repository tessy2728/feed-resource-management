import { UserAuth } from '../model/user.model';
const SESSION_NAME = 'app.session'; //Replace app with ProjectName

export const setUserSession = (data: UserAuth) => {
    localStorage.setItem(SESSION_NAME, JSON.stringify(data));
};

export const getUserSession = () => {
    const data = localStorage.getItem(SESSION_NAME) || '{}';
    return JSON.parse(data);
};

export const removeUserSession = () => {
    localStorage.removeItem(SESSION_NAME);
}

export const getAccessToken = () => getUserSession().accessToken;

export const getUserName = () => getUserSession().name;

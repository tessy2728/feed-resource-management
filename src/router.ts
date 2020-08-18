//ToDO
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects/component';
import Users from './pages/Users/UserListing';
import InvoiceGenerator from './pages/Invoice Trcker/component';
import Calendar from './pages/Calendar';
import { Roles } from './components/PrivateRoutes/roles';
import Components from './pages/Components';
// import Icons from "./views/Icons";
// import Typography from "./views/Typography";
// import TableList from "./views/TableList";
// import Upgrade from "./views/Upgrade";
// import UserPage from "./views/UserPage";

const dashRoutes = [
    {
        path: '/dashboard',
        name: 'Dashboard',
        icon: 'business_chart-bar-32',
        component: Dashboard,
        layout: '/home',
        role: [Roles.Admin, Roles.Manager, Roles.User],
    },
    {
        path: '/user-page',
        name: 'Users',
        icon: 'users_single-02',
        component: Users,
        layout: '/home',
        role: [Roles.Admin, Roles.Manager, Roles.User],
    },
    {
        path: '/projects',
        name: 'Projects',
        icon: 'location_map-big',
        component: Projects,
        layout: '/home',
        role: [Roles.Admin, Roles.Manager, Roles.User],
    },
    {
        path: '/components',
        name: 'Components',
        icon: 'design-2_ruler-pencil',
        component: Components,
        layout: '/home',
        role: [Roles.Admin, Roles.Manager, Roles.User],
    },
    {
        path: '/invoice',
        name: 'Invoice Generator',
        icon: 'ui-1_bell-53',
        component: InvoiceGenerator,
        layout: '/home',
        role: [Roles.Admin, Roles.Manager],
    },
    {
        path: '/calendar',
        name: 'Calendar',
        icon: 'ui-1_calendar-60',
        component: Calendar,
        layout: '/home',
        role: [Roles.Admin, Roles.Manager, Roles.User],
    },
    // {
    //   path: "/extended-tables",
    //   name: "Table List",
    //   icon: "files_paper",
    //   component: TableList,
    //   layout: "/admin"
    // },
    // {
    //   path: "/typography",
    //   name: "Typography",
    //   icon: "design-2_ruler-pencil",
    //   component: Typography,
    //   layout: "/admin"
    // },
    // {
    //   pro: true,
    //   path: "/upgrade",
    //   name: "Upgrade to PRO",
    //   icon: "objects_spaceship",
    //   component: Upgrade,
    //   layout: "/admin"
    // }
];
export default dashRoutes;

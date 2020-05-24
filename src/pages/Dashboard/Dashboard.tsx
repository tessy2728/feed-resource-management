import React from "react";
// react plugin used to create charts
// import { Line, Bar } from "react-chartjs-2";
// reactstrap components
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  CardTitle,
  Row,
  Col,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Table,
  Button,
  Label,
  FormGroup,
  Input,
  UncontrolledTooltip
} from "reactstrap";
// core components
import PanelHeader from "../../components/PanelHeader/PanelHeader";
import Loader from "../../components/Loader/Component";

class Dashboard extends React.Component<{}, {}> {
  render() {
    return (
      <Loader></Loader>
    );
  }
}
export default Dashboard;

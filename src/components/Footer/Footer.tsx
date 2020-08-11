/*eslint-disable*/
import React from "react";
import { Container } from "reactstrap";
type FooterProps = {
  default?: boolean,
  fluid?: boolean
};
const Footer = (props) => {
    return (
      <footer className={"footer" + (props.default ? " footer-default" : "")}>
        <Container fluid={props.fluid ? true : false}>
          <nav>
            <ul>
              <li>
                Feed Portal
              </li>
            </ul>
          </nav>
          <div className="copyright">
            &copy; {new Date().getFullYear()}, Designed by{" "} QBurst.
          </div>
        </Container>
      </footer>
    );
}
export default Footer;

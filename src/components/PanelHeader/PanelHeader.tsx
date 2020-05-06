import React from "react";
class PanelHeader extends React.Component<{}, {}> {
  props;
  constructor(p){
    super(p)
    this.props = {...p};
  }
  render() {
    return (
      <div
        className={
          "panel-header " +
          (this.props.size !== undefined
            ? "panel-header-" + this.props.size
            : "")
        }
      >
        {this.props.content}
      </div>
    );
  }
}
export default PanelHeader;

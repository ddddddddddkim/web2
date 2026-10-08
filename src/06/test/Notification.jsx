import React from "react";

//클래스형 컴포넌트
class Notification extends  React.Component{
    constructor(props) {
        super(props);
    }

    render() {
        return(
            <div className={"wrapper"}>
                <span className={"messageText"}>
                    {this.props.message}
                </span>

            </div>
        );
    }

    componentDidMount() {
        console.log(`${this.props.id}: componentDidMount called`);
    }

    componentDidUpdate(prevProps, prevState, snapshot) {
        console.log(`${this.props.id}: componentDidMount called`);
    }

    componentWillUnmount() {
        console.log(`${this.props.id}: componentDidMount called`);
    }
}

export default Notification;
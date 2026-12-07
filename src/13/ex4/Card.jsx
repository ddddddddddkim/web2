import React from "react";
import "./Card.css";

function Card(props) {
    const { title, backgroundColor, children } = props;

    return (
        <div
            className="Card"
            style={{ "--card-background": backgroundColor }}
        >
            {title && <h1 className="Card-title">{title}</h1>}
            {children}
        </div>
    );
}

export default Card;
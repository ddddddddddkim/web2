import React from "react";
import Button from "./Button";
import "./ConfirmDialog.css";

function  ConfirmDialog(props) {
    return(
        <div>
            <p>을 확인한 후 버튼을 눌러 주세요.</p>
            <br/>
            <Button color={'green'}>확인</Button> &nbsp;
            <Button color={'blue'}>취소</Button> &nbsp;
            <Button color={'red'}>초기화</Button> &nbsp;
        </div>

    );
}

export default ConfirmDialog
import React, { useState } from "react";

function FruitSelect() {
    const [value, setValue] = useState("apple");   // 첫 번째 옵션과 맞춰줌

    const handleChange = (event) => {
        setValue(event.target.value);
    }

    const handleSubmit = (event) => {
        alert("선택한 과일: " + value);
        event.preventDefault();
    }

    return(
        <form className="fruit-form" onSubmit={handleSubmit}>
            <label className="fruit-label">
                과일을 선택하세요:
                <select className="fruit-select" value={value} onChange={handleChange}>
                    <option value={"apple"}>사과</option>
                    <option value={"banana"}>바나나</option>
                    <option value={"grape"}>포도</option>
                    <option value={"melon"}>참외</option>
                </select>
            </label>
            <br/><br/>
            <button className="fruit-button" type={"submit"}>제출</button>
        </form>
    );
}

export default FruitSelect;
import React, { useState } from "react";
import DistanceInput from "./DistanceInput";

function DistanceConverter() {
    const [distance, setDistance] = useState("");
    const [unit, setUnit] = useState("km");

    const handleKmChange = (value) => {
        setDistance(value);
        setUnit("km");
    };

    const handleMileChange = (value) => {
        setDistance(value);
        setUnit("mile");
    };

    const convert = (value, multiplier) => {
        if (value === "") return "";

        const number = Number(value);
        if (!Number.isFinite(number)) return "";

        return String(Math.round(number * multiplier * 1000) / 1000);
    };

    const km = unit === "km" ? distance : convert(distance, 1.609344);
    const mile = unit === "mile" ? distance : convert(distance, 1 / 1.609344);

    return (
        <div
            style={{
                maxWidth: "400px",
                margin: "60px auto",
                padding: "24px",
                fontFamily: "sans-serif",
            }}
        >
            <h2>킬로미터 ↔ 마일 변환기</h2>

            <DistanceInput
                unit="km"
                distance={km}
                onDistanceChange={handleKmChange}
            />

            <DistanceInput
                unit="mile"
                distance={mile}
                onDistanceChange={handleMileChange}
            />

            <p>1마일 = 1.609344킬로미터</p>
        </div>
    );
}

export default DistanceConverter;
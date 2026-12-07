import React from "react";
import "./AttendanceBook.css";

const students = [
    {
        id: 1,
        name: "Inje",
    },
    {
        id: 2,
        name: "Steve",
    },
    {
        id: 3,
        name: "Bill",
    },
    {
        id: 4,
        name: "Jeff",
    },
];

function AttendanceBook(props) {
    return (
        <ul className="attendance-list">
            {students.map((student, index) => {
                return (
                    <li key={student.id} className="attendance-item">
                        {student.name}
                    </li>
                );
            })}
        </ul>
    );
}

export default AttendanceBook;
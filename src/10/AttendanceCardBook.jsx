import React from "react";
import img1 from "../imgs/1.jpg";

const students = [
    {
        id: 1,
        name: "장원영",
        grade: 1,
        major: "인공지능소프트웨어",
        avatar: img1
    },
    {
        id: 2,
        name: "안유진",
        grade: 2,
        major: "메카트로닉스",
        avatar: "https://randomuser.me/api/portraits/women/2.jpg"
    },
    {
        id: 3,
        name: "김리즈",
        grade: 3,
        major: "인공지능소프트웨어",
        avatar: "https://randomuser.me/api/portraits/women/3.jpg"
    },
    {
        id: 4,
        name: "박레이",
        grade: 4,
        major: "인공지능소프트웨어",
        avatar: "https://randomuser.me/api/portraits/women/4.jpg"
    },
];

function AttendanceCardBook() {

    return(
        <div className="attendance">
            <h2 className="attendance-title">학생 출석부</h2>
            <div className="student-list">
                {students.map((student) => (
                    <div key={student.id} className="student-card">
                        <img className="student-avatar" src={student.avatar} alt={student.name} />
                        <div className="student-info">
                            <h3>{student.name}</h3>
                            <p>{student.grade}학년 | {student.major}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AttendanceCardBook;
// // import React from 'react';
// // import ReactDOM from 'react-dom/client';
// // import './index.css';
// // // import App from './App';
// // // import TodoList from "./01/TodoList";
// // // import Library from "./03/enhanced_css/Library";
// // // import Clock from './04/Clock';
// // // import ConfirmDialog from "./04/ConfirmDialog";
// // // import ConfirmDialogList from './04/ConfirmDialogList';
// // // import WelcomeList from './04/WelcomeList'
// // // import BookList from './05/exam02/BookList'
// // // // import UserInfoList from "./05/exam03/UserInfoList";
// // // import NotificationList from './06/NotificationList';
// // // import CounterTest from './07/01/CounterTest';
// // import TextInputWithFocusButton from "./07/02/TextInputWithFocusButton";
// // // import reportWebVitals from './reportWebVitals';
// // // import Accommodate from "./07/Accommodate";
// // // import AttendanceCardBook from './10/AttendanceCardBook';   // ← 추가
// // //import FruitSelect from "./11/FruitSelect";
// // import Reservation from "./11/Reservation";
// //
// //
// // // const root = ReactDOM.createRoot(document.getElementById('root'));
// // // //setInterval(()=>{
// // // root.render(
// // //     <React.StrictMode>
// // //         {/*<App />*/}
// // //         {/*<TodoList/>*/}
// // //         {/*<Clock />*/}
// // //         {/*<ConfirmDialogList />*/}
// // //         {/*<WelcomeList />*/}
// // //         {/*<UserInfoList/>*/}
// // //         {/*<NotificationList />*/}
// // //         {/*<Accommodate/>*/}
// // //         <AttendanceCardBook />
// // //         import Reservation from './11/Reservation';   // 실제 폴더 번호에 맞게
// // //
// // //         root.render(
// // //         <React.StrictMode>
// // //             <Reservation />
// // //         </React.StrictMode>
// // //         );{/* ← 추가 */}
// // //
// // //     </React.StrictMode>
// // // );
// //
// // //     }
// // // )
// // // If you want to start measuring performance in your app, pass a function
// // // to log results (for example: reportWebVitals(console.log))
// // // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// // // reportWebVitals();
// import React from "react";
// import ReactDOM from "react-dom/client";
// import "./index.css";
// import App from "./App";
//
// const root = ReactDOM.createRoot(document.getElementById("root"));
//
// root.render(
//     <React.StrictMode>
//         <App />
//     </React.StrictMode>
// );
import React from "react";
import ReactDOM from "react-dom/client";
import DarkOrLight from "./14/DarkOrLight";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <React.StrictMode>
        <DarkOrLight />
    </React.StrictMode>
);
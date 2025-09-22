import React from "react";
import Task from "../components/Task";
// import TaskCardList from "../components/TaskCard ";
import TaskTable from "../components/TaskTable";

const AdminDashboard = () => {
  return (
    <div className="">
      <div className="mb-5">
        <h1 className="text-3xl text-gray-300 font-bold border-b">All Task</h1>
      </div>
      {/* <TaskCardList /> */}
      <TaskTable />
    </div>
  );
};

export default AdminDashboard;

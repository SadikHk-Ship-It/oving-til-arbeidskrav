import React from "react";
import { TaskList } from "./taskList.jsx";
import { TaskForm } from "./taskForm.jsx";

export function FrontPage({ tasks, onAddTask, onUpdateTask }) {
  return (
    <div className="page-layout">
      {/* Venstre kolonne */}
      <div className="new-task-section">
        <h2>Add New Task</h2>
        <TaskForm onAddTask={onAddTask} />
      </div>

      {/* Høyre kolonne */}
      <div className="task-list-section">
        <h1>My Tasks</h1>
        <TaskList tasks={tasks} onUpdateTask={onUpdateTask} />
      </div>
    </div>
  );
}

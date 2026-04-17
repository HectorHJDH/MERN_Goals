import React from "react";

import GoalList from "./components/GoalList/GoalList";
import NewGoal from "./components/NewGoal/NewGoal";

const App = () => {
  const courseGoals = [
    { id: "cg1", text: "Finish the course" },
    { id: "cg2", text: "Learn all about the course main topic" },
    { id: "cg3", text: "Finish the course" },
  ];

  return (
    <div>
      <h1>Course Goals</h1>
      <NewGoal />
      <GoalList goals={courseGoals} />
    </div>
  );
};

export default App;

import React, { useState } from "react";
import Auth from "./components/Auth";
import TaskManager from "./components/TaskManager";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      {user ? (
        <TaskManager user={user} />
      ) : (
        <Auth setUser={setUser} />
      )}
    </div>
  );
}

export default App;

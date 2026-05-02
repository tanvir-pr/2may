import { useState } from 'react'
import App1 from "./App1";
import App2 from "./App2";

function App() {
  const [menu, setMenu] = useState("app1");
  return (
    <div>
      <h1>React SPA example</h1>
      <nav>
        <button onClick={() => setMenu("app1")}>App1</button> 
        <button onClick={() => setMenu("app2")}>App2</button>
      </nav>
      <hr />
      {menu === "app1" && <App1 />}
      {menu === "app2" && <App2 />}
    </div>
  );
}
export default App

import { useState } from "react";

function App() {
  const [color, setColor] = useState("");

  return (
  <div>
          <div><input style={{background:color, width:"100px",height:"100px"}}type="text"/>
        </div>

      <div>
        
      <input
        style={{ width:"100px",height:"50px",fontSize:"30px"}}
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />
      </div>


     
    </div>
  );
}

export default App;
import React, { createContext, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./components/home";

import Registration from "./components/Registration";
import Login from "./components/Login";

export const TextContext = createContext();
function App() {
     const [state, setState] = useState("");
     return (
          <div>
               <TextContext.Provider value={{ state, setState }}>
                    <Routes>
                         <Route path="/" element={<Registration />} />
                         <Route path="/Log" element={<Login/>} />
                         <Route path="/Home" element={<Home />} />
                    </Routes>
               </TextContext.Provider>
          </div>
     )
}

export default App;

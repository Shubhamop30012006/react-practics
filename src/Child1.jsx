import React, { createContext } from 'react';
import Child3 from './Child3'; // not Child2 if you're using Child3 directly

// Step 1: Create context
const userContext = createContext();

const Child1 = () => {
  // Step 2: Provide context value
  return (
    <userContext.Provider value={{ name: "Shubham" }}>
      <Child3 />
    </userContext.Provider>
  );
};

// Step 3: Export context
export { userContext };
export default Child1;
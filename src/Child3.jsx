import React, { useContext, useState } from 'react';
import { userContext } from './Child1';

const Child3 = () => {
  const user = useContext(userContext);

  return (
    <div>
      {user.name}
    </div>
  );
}

export default Child3;



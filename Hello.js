import React from 'react';

export default ({ name, color }) => 
<h2 className={`text-${color}-darker`}>Hello {name}!</h2>;

import { useState } from 'react';
import Button from './Button';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
        <Button color="green" onClick={() => setCount(count + 1)}>Increment</Button>
        <Button color="red" onClick={() => setCount(count - 1)}>Decrement</Button>
        <Button color="grey" onClick={() => setCount(0)}>Reset</Button>
      </div>
    </div>
  );
}

export default App;

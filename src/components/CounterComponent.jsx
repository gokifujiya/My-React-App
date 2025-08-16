import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement } from '../actions/actions';

export default function CounterComponent() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div style={{ fontFamily: 'system-ui', textAlign: 'center', padding: 24 }}>
      <h1>Count: {count}</h1>
      <div style={{ display: 'inline-flex', gap: 8 }}>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <button onClick={() => dispatch(increment())}>Increment</button>
      </div>
    </div>
  );
}


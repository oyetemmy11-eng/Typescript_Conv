import React from 'react';

// Define an interface for the props to ensure type safety
interface GreetingProps {
  name: string;
}

// Use React.FC (Functional Component) generic type with the props interface
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;

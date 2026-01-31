import React, { Component } from 'react';

// Define the interface for State
interface CounterState {
    count: number;
}

// Define the interface for Props (empty in this case, but good practice to define)
interface CounterProps { }

// Pass Props and State interfaces to the Component generic
class Counter extends Component<CounterProps, CounterState> {
    // Initialize state with type safety inferred or explicitly set
    state: CounterState = {
        count: 0
    };

    increment = () => {
        // setState automatically infers the state shape
        this.setState({ count: this.state.count + 1 });
    };

    render() {
        return (
            <div>
                <p>Count: {this.state.count}</p>
                <button onClick={this.increment}>Increment</button>
            </div>
        );
    }
}

export default Counter;

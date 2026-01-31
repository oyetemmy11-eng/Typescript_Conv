# Steps to Convert Request Code to TypeScript

Here is a breakdown of the steps taken to convert the provided JavaScript React components into TypeScript.

## General Steps
1.  **File Extension Change**: Changed the file extensions from `.js` (implied) to `.tsx`. This tells the TypeScript compiler that these files contain JSX code.
2.  **Interface Definition**: Created TypeScript `interfaces` to define the shape of `props` and `state`. This is the core of adding type safety.

## Code 01: Greeting Component (Functional)

### Original JS
```javascript
const Greeting = ({ name }) => { ... }
```

### Steps Taken
1.  **Defined `GreetingProps`**:
    ```typescript
    interface GreetingProps {
      name: string;
    }
    ```
    We identified that `name` is expected to be a string.
2.  **Typed the Component**:
    Used `React.FC<GreetingProps>` (Function Component) to tell TypeScript that `Greeting` is a React component that accepts `GreetingProps`.
    ```typescript
    const Greeting: React.FC<GreetingProps> = ({ name }) => { ... }
    ```
    *Note: Alternatively, you can inline the props type like `function Greeting({ name }: GreetingProps) {}`.*

## Code 02: Counter Component (Class)

### Original JS
```javascript
class Counter extends Component {
  state = { count: 0 };
  ...
}
```

### Steps Taken
1.  **Defined `CounterState`**:
    ```typescript
    interface CounterState {
      count: number;
    }
    ```
    Defined that the state has a `count` property of type `number`.
2.  **Defined `CounterProps`**:
    ```typescript
    interface CounterProps {}
    ```
    Even though there are no props, it's good practice to define an empty interface or use `{}`.
3.  **Typed the Class**:
    Passed these interfaces to the `Component` generic class: `Component<Props, State>`.
    ```typescript
    class Counter extends Component<CounterProps, CounterState> { ... }
    ```
4.  **Typed State and Methods**:
    - Explicitly typed the class property `state: CounterState` (optional if inferred, but good for clarity).
    - `setState` now knows that it expects a partial `CounterState`, preventing typos like `this.setState({ coumnt: 1 })`.

## Summary
By adding these types, we ensure:
-   **Autocomplete**: IDEs will suggest available props and state properties.
-   **Error Checking**: You cannot pass a number where a string is expected, or access a state property that doesn't exist.

import { useState } from "react";

const Statistics = (props) => {
  if (props.value === 0) {
    return <p>{props.text}: No feedback given</p>;
  }

  return (
    <tr>
      <td>{props.text}</td>
      <td>
        {props.value} {props.endAdornment}
      </td>
    </tr>
  );
};

const Button = (props) => <button onClick={props.onClick}>{props.text}</button>;

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  return (
    <div>
      <h1>Give Feedback</h1>
      <Button onClick={() => setGood(good + 1)} text="Good" />
      <Button onClick={() => setNeutral(neutral + 1)} text="Neutral" />
      <Button onClick={() => setBad(bad + 1)} text="Bad" />
      {good || neutral || bad ? (
        <>
          <h2>Statistics</h2>
          <table>
            <tbody>
              <Statistics text="Good" value={good} />
              <Statistics text="Neutral" value={neutral} />
              <Statistics text="Bad" value={bad} />
              <Statistics text="Total" value={good + neutral + bad} />
              <Statistics
                text="Average"
                value={(good - bad) / (good + neutral + bad) || 0}
              />
              <Statistics
                text="Positive"
                value={good / (good + neutral + bad) || 0}
                endAdornment="%"
              />
            </tbody>
          </table>
        </>
      ) : (
        <p>
          <b>No feedback given</b>
        </p>
      )}
    </div>
  );
};

export default App;

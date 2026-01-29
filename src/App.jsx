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
  const anecdotes = [
    "If it hurts, do it more often.",
    "Adding manpower to a late software project makes it later!",
    "The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "Premature optimization is the root of all evil.",
    "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
    "Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.",
    "The only way to go fast, is to go well.",
  ];

  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const [selected, setSelected] = useState(0);
  const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0));

  return (
    <>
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
      <div>
        <h1>Anecdote of the day</h1>
        <Button
          onClick={() =>
            setVotes(votes.map((vote, i) => (i === selected ? vote + 1 : vote)))
          }
          text="Vote"
        />
        <Button
          onClick={() =>
            setSelected(Math.floor(Math.random() * anecdotes.length))
          }
          text="Next Anecdote"
        />
        <p>{anecdotes[selected]}</p>
        <p>
          Votes: {votes[selected]} {console.log(votes)}
        </p>
        <h1>Anecdote with most votes</h1>
        {Math.max(...votes) === 0 ? (
          <p>No votes given</p>
        ) : (
          <>
            <p>{anecdotes[votes.indexOf(Math.max(...votes))]}</p>
            <p>has {Math.max(...votes)} votes</p>
          </>
        )}
      </div>
    </>
  );
};

export default App;

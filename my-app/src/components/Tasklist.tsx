function Tasklist() {
  const Tasks = [
    "Brush my teeth",
    "Take my bath",
    "Do my classwork",
    "Go to the clinc",
  ];
  return (
    <div>
      <h2>My Tasks</h2>
      <ol>
        {Tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ol>
    </div>
  );
}
export default Tasklist;

function Fruitlist() {
  const fruits = ["Blueberries", "Grape", "Mango"];
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}
export default Fruitlist;

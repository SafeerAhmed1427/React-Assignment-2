import Result from "./components/Result";
import Fail from "./components/Fail";

function App() {
  const students = [
    { name: "Ali", marks: 95 },
    { name: "Ahmed", marks: 82 },
    { name: "Sara", marks: 74 },
    { name: "Ayesha", marks: 66 },
    { name: "Hamza", marks: 55 },
    { name: "Zain", marks: 40 },
  ];

  return (
    <div>
      <Result students={students} />
      <Fail students={students} />
    </div>
  );
}

export default App;
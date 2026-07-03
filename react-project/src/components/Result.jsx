function Result({ students }) {
    const getGrade = (marks) =>
      marks >= 90 ? "A" :
      marks >= 80 ? "B" :
      marks >= 70 ? "C" :
      marks >= 60 ? "D" :
      marks >= 50 ? "E" : "F";
  
    return (
      <div>
        <h2>Results</h2>
  
        {students.map((s, i) => (
          <div key={i}>
            <p>{s.name}</p>
            <p>{s.marks}</p>
            <p>Grade: {getGrade(s.marks)}</p>
            <hr />
          </div>
        ))}
      </div>
    );
  }
  
  export default Result;
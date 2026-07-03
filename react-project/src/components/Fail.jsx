export default function Fail({ students }) {
    return (
      <div>
        <h2>Failed Students</h2>
  
        {students
          .filter((s) => s.marks < 50)
          .map((s, i) => (
            <div key={i}>
              <p>Name: {s.name}</p>
              <p>Marks: {s.marks}</p>
              <hr />
            </div>
          ))}
      </div>
    );
  }
import ReactDOM from 'react-dom/client';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

const students = [
  { company: "CodeGym", contact: "0123456789", country: "Viet Nam" },
  { company: "FPT Software", contact: "0987654321", country: "Viet Nam" },
  { company: "Alfreds Futterkiste", contact: "Maria Anders", country: "Germany" },
  { company: "Centro comercial Moctezuma", contact: "Francisco Chang", country: "Mexico" },
  { company: "Ernst Handel", contact: "Roland Mendel", country: "Austria" }
];

root.render(
  <>
    <h2>Students' Information:</h2>
    <table className="table">
      <thead>
        <tr>
          <th>Company</th>
          <th>Contact</th>
          <th>Country</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student, index) => (
          <tr key={index}>
            <td>{student.company}</td>
            <td>{student.contact}</td>
            <td>{student.country}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
);
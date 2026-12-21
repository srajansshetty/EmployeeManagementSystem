 import './App.css'
 
 const App= () => {


    const students = [
    {
        id: 1,
        name: "Rahul",
        email: "rahul@gmail.com",
        department: "CSE"
    },
    {
        id: 2,
        name: "Srajan",
        email: "srajan@gmail.com",
        department: "ISE"
    },
    {
        id: 3,
        name: "Arun",
        email: "arun@gmail.com",
        department: "ECE"
    }
];


    return(
        <div className="container">
            <h1>Student Management System</h1>
            <p>manage your students efficiently</p>
            <table><thead><tr><th>ID</th><th>Name</th><th>email</th><th>department</th></tr></thead><tbody>
           {students.map(val => <tr key={val.id}>   <td>{val.id}</td><td>{val.name}</td><td>{val.email}</td><td>{val.department}</td></tr>)}
           </tbody></table> 
        </div>
    );
}


export default App;
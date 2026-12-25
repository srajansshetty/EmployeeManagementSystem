import {useState} from 'react' 

import './App.css'
 
 const App= () => {

      const[students, setStudents] = useState([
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
]);


    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[department, setDepartment] = useState("");
    const[edit, setedit] = useState(null);
    const[search, setsearch]= useState("");

    const userName = (event) => {
        setName(event.target.value);
    }
      const userEmail = (event) => {
        setEmail(event.target.value);
    }

      const userDepartment = (event) => {
        setDepartment(event.target.value);
    }

    const addStudent = () =>
    {
       if(!name.trim()) { 
        alert("please enter your name");
        return;
       }
          if(!email.trim()) { 
        alert("please enter your email");
        return;
          }

          if(!department) { 
        alert("please enter your department");
        return;
          }
       if(!email.includes("@")){
        alert("please enter a valid email");
        return;
       }
        const newStudent = {
            id: Date.now(),
            name : name,
            email : email,
            department: department
        }
        setStudents([...students, newStudent]);

        setName("");
        setEmail("");
        setDepartment("");

    }

const userDelete = (id) =>
{
    const showstudent = students.find(val => val.id === id)
    const confirmDelete = window.confirm("are you sure you want to delete " + showstudent.name);

    if(confirmDelete){
    setStudents(students.filter(val => val.id !== id))
    }
}


const userEdit= (id) => {

    const selectedStudent = (students.find(val => val.id ===id))

    setDepartment(selectedStudent.department);
    setEmail(selectedStudent.email);
    setName(selectedStudent.name);
    setedit(id);


}

const updateStudent = () => {

   
    const updatedStudents = students.map(val =>
        val.id === edit
            ? {
                ...val,
                name: name,
                email: email,
                department: department
            }
            : val
    );

    setStudents(updatedStudents);

    setName("");
    setEmail("");
    setDepartment("");
    setedit(null);
};


const searching = (event) => {
       setsearch(event.target.value);
       
}

const filteredStudents = students.filter(val =>
    val.name.toLowerCase().includes(search.toLowerCase())
);


    return(
        <div className="container">
            <h1>Student Management System</h1>
            <p>manage your students efficiently</p>
            <label>Name</label>
            <input placeholder='enter your name' type='text' value={name} onChange={userName}></input>
            <label>Email</label>
            <input placeholder='enter your mail' type='email' value={email} onChange={userEmail}></input>
             <label>Department</label>
            <select value={department} onChange={userDepartment}>
                
                  <option value="">select Department</option>
                <option value="CSE">CSE</option>
            <option value="ISE">ISE</option>
            <option value="ECE">ECE</option>
            </select>
          
            <button onClick={edit!==null ? updateStudent : addStudent} >{edit !== null ? "update student" : "add student"}</button>
            <div><label>search</label><input onChange={searching} placeholder='enter the name to search' type='text' value={search}></input></div>
            <table><thead><tr><th>ID</th><th>Name</th><th>email</th><th>department</th><th>Functions</th></tr></thead><tbody>
           {filteredStudents.map(val => <tr key={val.id}>   <td>{val.id}</td><td>{val.name}</td><td>{val.email}</td><td>{val.department}</td><td><button onClick={() => userDelete(val.id)}>Delete</button><button onClick={() => userEdit(val.id)}>edit</button></td></tr>)}
           </tbody></table> 
           <div className="footer">All rights reserved</div>
        </div>
    );
}


export default App;
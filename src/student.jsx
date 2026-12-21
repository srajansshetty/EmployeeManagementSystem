 const Student = ({name, age , salary, rolln = 23}) =>
 {
    return(
        <div>
            <p>name = {name}</p>
             <p>age = {age}</p>
              <p>salary = {salary}</p>
              <p>rollno ={rolln}</p>
        </div>
        
    );
 }

 export default Student;
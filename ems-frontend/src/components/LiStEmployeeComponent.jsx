import React, {useEffect, useState} from 'react'
import { listEmployees } from '../services/EmployeeService'
import {useNavigate} from 'react-router-dom'
import { deleteEmployeeById } from '../services/EmployeeService'

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState([])
    const navigator = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, [])

    function getAllEmployees(){
        listEmployees().then((response) => {
            setEmployees(response.data)
        }).catch(error => {
            console.log(error);
        })
    }

    function addNewEmployee(){
        navigator("/add-employee")
    }

    function updateEmployee(id){
        navigator(`/update-employee/${id}`)
    }

    function deleteEmployee(id){
            deleteEmployeeById(id).then((response) => {
                console.log(response.data);
                    getAllEmployees();
                }).catch(error => { 
                    console.log(error); })
    }

  return (
    <div className='container'>
        <h2 className='title'>List of Employees</h2>
        <button type="button" class="btn btn-secondary" onClick={addNewEmployee}>Add Employee</button>
        <br></br><br></br>
        <table className='table table-bordered table-striped'>
            <thead>
                <tr>
                    <th>Employee Id</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email Id</th>
                </tr>
            </thead>
            <tbody>
                {employees.map(employee => 
                    <tr key={employee.id}>
                        <td>{employee.id}</td>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.email}</td>
                        <td>
                            <button style={{marginRight: '10px'}} className="btn btn-primary" onClick={() => updateEmployee(employee.id)}>Update</button>
                            <button className="btn btn-danger" onClick={() => deleteEmployee(employee.id)}>Delete</button>
                        </td>
                    </tr>
                )
                }
            </tbody>
        </table>
    </div>
  )
}

export default ListEmployeeComponent
import React, { use } from 'react'
import { useEffect } from 'react'
import { listDepartments } from '../services/DepartmentService'
import {useNavigate} from 'react-router-dom'
import { deleteDepartmentById } from '../services/DepartmentService'

const ListdepartmentsComponent = () => {

    const [departments, setDepartments] = React.useState([])
    const navigator = useNavigate();

    useEffect(() => {
        getAllDepartments();
    }, [])

    function getAllDepartments(){
        listDepartments().then((response) => {
            setDepartments(response.data)
        }).catch(error => {
            console.log(error);
        })
    }

    function addNewDepartment(){
        navigator("/department")
    }

    function updateDepartment(id){
        navigator(`/department/${id}`)
    }

    function deleteDepartment(id){
        deleteDepartmentById(id).then((response) => {
            console.log(response.data);
                getAllDepartments();
            }).catch(error => { 
                console.log(error);
            })
        }  

  return (
    <div className='container'>
        <h2 className='title'>List of Departments</h2>
        <button type="button" class="btn btn-secondary" onClick={addNewDepartment}>Add Department</button>
        <br></br><br></br>
        <table className='table table-bordered table-striped'>
            <thead>
                <tr>
                    <th>Department Id</th>
                    <th>Department Name</th>
                    <th>Department Description</th>
                </tr>
            </thead>
            <tbody>
                {departments.map(department => 
                    <tr key={department.id}>
                        <td>{department.id}</td>
                        <td>{department.departmentName}</td>
                        <td>{department.departmentDescription}</td>
                        <td>
                            <button style={{marginRight: '10px'}} className="btn btn-primary" onClick={() => updateDepartment(department.id)}>Update</button>
                            <button className="btn btn-danger" onClick={() => deleteDepartment(department.id)}>Delete</button>
                        </td>
                    </tr>
                )
                }
            </tbody>
        </table>
    </div>
  )
}

export default ListdepartmentsComponent
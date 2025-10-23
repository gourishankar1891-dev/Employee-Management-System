import React, { useState } from 'react'
import { addDepartment } from '../services/DepartmentService'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getDepartmentById } from '../services/DepartmentService'
import { updateDepartmentById } from '../services/DepartmentService'

const DepartmentComponent = () => {

    const [departmentName, setDepartmentName]= useState('')
    const [departmentDescription, setDepartmentDescription]= useState('')
    const navigator = useNavigate();
    const {id} = useParams();

    const [errors, setErrors] = useState({
            departmentName: '',
            departmentDescription: '',
        })

    useEffect(() => {
            if (id) {
                getDepartmentById(id).then((response) => {
                    setDepartmentName(response.data.departmentName);
                    setDepartmentDescription(response.data.departmentDescription);
                }).catch(error => {
                    console.log(error);
                });
            }
        }, [id])

    function saveOrUpdateDepartment(event){
        event.preventDefault();

        if(validateForm()){
            const department = {departmentName, departmentDescription};
        console.log(department);

        if(id){
            updateDepartmentById(id, department).then((response) => {
                console.log(response.data);
                navigator("/departments");
            console.log("Updated department with id:", id);
        });
        }
        else{
            addDepartment(department).then((response) => {
                console.log(response.data);
                navigator("/departments");
            });
        }
        }
        
    }

    function validateForm() {
        let valid = true;
        const errorsCopy = { ... errors };

        if(departmentName.trim()) {
            errorsCopy.departmentName = '';
        } else{
            errorsCopy.departmentName = "Department Name is required";
            valid = false;
        }

        if(departmentDescription.trim()) {
            errorsCopy.departmentDescription = '';
        } else{
            errorsCopy.departmentDescription = "Department Description is required";
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    function pageTitle(){
        if(id){
            return <h2 className='text-center'>Update Department</h2>
        } else{
            return <h2 className='text-center'>Add Department</h2>
        }
    }

  return (
    <div className='container'>
        <br></br>
        <div className='card col-md-6 offset-md-3 offset-md-3'>
            {
                pageTitle()
            }
            <div className='card-body'>
                <form>
                    <div className='form-group mb-2'>
                        <label className='form-label'>Department Name :</label>
                        <input 
                            type="text" 
                            placeholder='Enter Department Name' 
                            name='departmentName'
                            value={departmentName}
                            className={`form-control ${errors.departmentName ? 'is-invalid' : ''}`}
                            onChange={(e) => setDepartmentName(e.target.value)}></input>
                        {errors.departmentName && <div className='invalid-feedback'>{errors.departmentName}</div>}
                    </div>
                    <div className='form-group mb-2'>
                        <label className='form-label'>Department Description :</label>
                        <input 
                            type="text" 
                            placeholder='Enter Department Description' 
                            name='departmentDescription'
                            value={departmentDescription}
                            className={`form-control ${errors.departmentDescription ? 'is-invalid' : ''}`}
                            onChange={(e) => setDepartmentDescription(e.target.value)}></input>
                        {errors.departmentDescription && <div className='invalid-feedback'>{errors.departmentDescription}</div>}
                    </div>
                    <button className='btn btn-success' type='submit' onClick={saveOrUpdateDepartment}>Submit</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default DepartmentComponent
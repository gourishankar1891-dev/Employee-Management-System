import React, { use } from 'react'
import { useParams } from 'react-router-dom'
import { getEmployeeById } from '../services/EmployeeService'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { updateEmployeeById } from '../services/EmployeeService'
import { useState } from 'react'

const EmployeeUpdateComponent = () => {

    const[firstName, setFirstName] = React.useState('')
    const[lastName, setLastName] = React.useState('')
    const[email, setEmail] = React.useState('')
    const {id} = useParams();

    const [errors, setErrors] = useState({
            firstName: '',
            lastName: '',
            email: ''
        })

    useEffect(() => {
        if (id) {
            getEmployeeById(id).then((response) => {
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
            }).catch(error => {
                console.log(error);
            });
        }
    }, [id])

    const navigator = useNavigate();
    function updateEmployee(event){
        event.preventDefault();
        if(validateForm()){
            if(id){
                const employee = {firstName, lastName, email};
                console.log(employee);
        
                updateEmployeeById(employee, id).then((response) => {
                    console.log(response.data);
                    navigator("/employees");
                });;
        }
        }
            
    
    }

    function validateForm() {
        let valid = true;
        const errorsCopy = { ... errors };

        if(firstName.trim()) {
            errorsCopy.firstName = '';
        } else{
            errorsCopy.firstName = "First Name is required";
            valid = false;
        }

        if(lastName.trim()) {
            errorsCopy.lastName = '';
        } else{
            errorsCopy.lastName = "Last Name is required";
            valid = false;
        }

        if(email.trim()) {
            errorsCopy.email = '';
        } else{
            errorsCopy.email = "Email is required";
            valid = false;
        }
        
        setErrors(errorsCopy);
        return valid;
    }


  return (
    <div className='container'>
        <br></br>
        <div className='card col-md-6 offset-md-3 offset-md-3'>
            <h2 className='text-center'>Update Employee</h2>
            <div className='card-body'>
                <form>
                    <div className='form-group mb-2'>
                        <label className='form-label'>First Name :</label>
                        <input 
                            type="text" 
                            placeholder='Enter First Name' 
                            name='firstName'
                            value={firstName}
                            className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                            onChange={(e) => setFirstName(e.target.value)}></input>
                        {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
                    </div>
                    <div className='form-group mb-2'>
                        <label className='form-label'>Last Name :</label>
                        <input 
                            type="text" 
                            placeholder='Enter Last Name' 
                            name='lastName'
                            value={lastName}
                            className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                            onChange={(e) => setLastName(e.target.value)}></input>
                        {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
                    </div>
                    <div className='form-group mb-2'>
                        <label className='form-label'>Email :</label>
                        <input 
                            type="text" 
                            placeholder='Enter Email Id' 
                            name='email'
                            value={email}
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                            onChange={(e) => setEmail(e.target.value)}></input>
                        {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                    </div>
                    <button className='btn btn-success' type='submit' onClick={updateEmployee}>Update</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default EmployeeUpdateComponent
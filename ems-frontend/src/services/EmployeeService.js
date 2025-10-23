import axios from "axios";

const EMPLOYEE_API_BASE_URL = "http://localhost:8080/api/employees";

const EMPLOYEE_API_ADD_EMPLOYEE = "http://localhost:8080/api/employees/addemployees";

export const listEmployees = () => axios.get(EMPLOYEE_API_BASE_URL);

export const addEmployee = (employee) => axios.post(EMPLOYEE_API_ADD_EMPLOYEE, employee);

export const getEmployeeById = (id) => axios.get(EMPLOYEE_API_BASE_URL + '/' + id);

export const updateEmployeeById = (employee, id) => axios.put(EMPLOYEE_API_BASE_URL + '/' + id, employee);

export const deleteEmployeeById = (id) => axios.delete(EMPLOYEE_API_BASE_URL + '/' + id);
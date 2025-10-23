import axios from "axios";

const DEPARTMENT_API_BASE_URL = "http://localhost:8080/api/department";

const DEPARTMENT_API_ADD_DEPT_URL = "http://localhost:8080/api/department/add-department";


export const listDepartments = () => axios.get(DEPARTMENT_API_BASE_URL);

export const addDepartment = (department) => axios.post(DEPARTMENT_API_ADD_DEPT_URL, department);

export const getDepartmentById = (id) => axios.get(DEPARTMENT_API_BASE_URL + '/' + id);

export const updateDepartmentById = (id, department) => axios.put(DEPARTMENT_API_BASE_URL + '/' + id, department);

export const deleteDepartmentById = (id) => axios.delete(DEPARTMENT_API_BASE_URL + '/' + id);
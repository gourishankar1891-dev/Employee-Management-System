import { useState } from 'react'
import './App.css'
import ListEmployeeComponent from './components/LiStEmployeeComponent'
import HeaderComponent from './components/HeaderComponent'
import EmployeeAddComponent from './components/EmployeeAddComponent'
import EmployeeUpdateComponent from './components/EmployeeUpdateComponent'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import FooterComponent from './components/FooterComponent'
import ListdepartmentsComponent from './components/ListdepartmentsComponent'
import DepartmentComponent from './components/DepartmentComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
    <BrowserRouter>
        <HeaderComponent/>
          <Routes> 
            {/* //http://localhost:3000/ */}
            <Route path="/" element={<ListEmployeeComponent/>}></Route>
            {/* //http://localhost:3000/employees */}
            <Route path="/employees" element={<ListEmployeeComponent/>}></Route>
            {/* //http://localhost:3000/add-employee */}
            <Route path="/add-employee" element={<EmployeeAddComponent/>}></Route>
            {/* //http://localhost:3000/update-employee */}
            <Route path="/update-employee/:id" element={<EmployeeUpdateComponent/>}></Route>
            {/* //http://localhost:3000/departments */}
            <Route path="/departments" element={<ListdepartmentsComponent/>}></Route>
            {/* //http://localhost:3000/departments */}
            <Route path="/department" element={<DepartmentComponent/>}></Route>
            {/* //http://localhost:3000/departments/{id} */}
            <Route path="/department/:id" element={<DepartmentComponent/>}></Route>
          </Routes>
        <FooterComponent/>
    </BrowserRouter>
    </div>
  )
}

export default App

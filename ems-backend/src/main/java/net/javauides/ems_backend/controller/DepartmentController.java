package net.javauides.ems_backend.controller;

import lombok.AllArgsConstructor;
import net.javauides.ems_backend.dto.DepartmentDto;
import net.javauides.ems_backend.service.DepartmentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@AllArgsConstructor
@RestController
@RequestMapping("/api/department")
public class DepartmentController {

    private DepartmentService departmentService;

    @GetMapping
    public ResponseEntity<List<DepartmentDto>> getAllDepartments() {
            List<DepartmentDto> departmentDtos = departmentService.getAllDepartments();

            return new ResponseEntity<>(departmentDtos, HttpStatus.OK);
    }

    @PostMapping("/add-department")
    public ResponseEntity<DepartmentDto> createDepartment(@RequestBody DepartmentDto departmentDto) {
           DepartmentDto savedDepartment = departmentService.createDepartment(departmentDto);

           return new ResponseEntity<>(savedDepartment, HttpStatus.OK);
    }

    @GetMapping("{id}")
    public ResponseEntity<DepartmentDto> getDepartmentById(@PathVariable("id") Long id) {
            DepartmentDto getDepartment= departmentService.getDepartmentById(id);

            return new ResponseEntity<>(getDepartment, HttpStatus.OK);
    }

    @PutMapping("{id}")
    public ResponseEntity<DepartmentDto>  updateDepartment(@PathVariable("id") Long id, @RequestBody DepartmentDto departmentDto) {
            DepartmentDto updatedDepartment = departmentService.updateDepartment(id, departmentDto);

            return new ResponseEntity<>(updatedDepartment, HttpStatus.OK);
    }

    @DeleteMapping("{id}")
    public ResponseEntity<String> deleteDepartmentById(@PathVariable("id") Long id) {
        departmentService.deleteDepartmentById(id);

        return new ResponseEntity<>("Deleted Department Successfully!", HttpStatus.OK);
    }

}

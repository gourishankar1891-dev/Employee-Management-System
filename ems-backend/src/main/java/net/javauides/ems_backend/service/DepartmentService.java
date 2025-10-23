package net.javauides.ems_backend.service;

import net.javauides.ems_backend.dto.DepartmentDto;

import java.util.List;

public interface DepartmentService {

    List<DepartmentDto> getAllDepartments();

    DepartmentDto createDepartment(DepartmentDto departmentDto);

    DepartmentDto getDepartmentById(Long id);

    DepartmentDto updateDepartment(Long id, DepartmentDto departmentDto);

    void deleteDepartmentById(Long id);
}

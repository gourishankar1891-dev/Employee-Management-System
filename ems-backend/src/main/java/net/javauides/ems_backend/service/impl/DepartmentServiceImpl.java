package net.javauides.ems_backend.service.impl;

import lombok.AllArgsConstructor;
import net.javauides.ems_backend.dto.DepartmentDto;
import net.javauides.ems_backend.entity.Department;
import net.javauides.ems_backend.exception.ResourceNotFoundException;
import net.javauides.ems_backend.mapper.DepartmentMapper;
import net.javauides.ems_backend.repository.DepartmentRepository;
import net.javauides.ems_backend.service.DepartmentService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class DepartmentServiceImpl implements DepartmentService {

    private DepartmentRepository departmentRepository;



    @Override
    public List<DepartmentDto> getAllDepartments() {
        List<Department> departments = departmentRepository.findAll();

        return departments.stream().map(DepartmentMapper:: mapToDepartmentDto)
                .collect(Collectors.toList());
    }

    @Override
    public DepartmentDto createDepartment(DepartmentDto departmentDto) {
        Department department= DepartmentMapper.mapToDepartment(departmentDto);
        departmentRepository.save(department);
        return DepartmentMapper.mapToDepartmentDto(department);
    }

    @Override
    public DepartmentDto getDepartmentById(Long id) {
        Department department = departmentRepository.findById(id)
                        .orElseThrow(() -> new ResourceNotFoundException(id + "doesn't exist in Database"));

        return DepartmentMapper.mapToDepartmentDto(department);
    }

    @Override
    public DepartmentDto updateDepartment(Long id, DepartmentDto departmentDto) {
        Department department = departmentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(id + "doesn't exist in Database"));
        department.setDepartmentName(departmentDto.getDepartmentName());
        department.setDepartmentDescription(departmentDto.getDepartmentDescription());
        departmentRepository.save(department);
        return DepartmentMapper.mapToDepartmentDto(department);
    }

    @Override
    public void deleteDepartmentById(Long id) {
        Department department= departmentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(id + "doesn't exist"));
        departmentRepository.deleteById(id);
    }

}

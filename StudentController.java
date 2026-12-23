
package com.vcube.studentportal.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.vcube.studentportal.model.Student;
import com.vcube.studentportal.repo.StudentRepo;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    @Autowired
    StudentRepo studentRepo;

    // Hello message
    @GetMapping("/hello")
    public String hello() {
        return "Hello, welcome to Student Portal!";
    }

    // Get all students
    // http://localhost:8080/getStudentList
    @GetMapping("/getStudentList")
    public List<Student> getAllStudents() {
        return studentRepo.findAll();
    }

    // Get student by ID
    // http://localhost:8080/getStudent/1
    @GetMapping("/getStudent/{stid}")
    public Student getStudent(@PathVariable Integer stid) {
        return studentRepo.findById(stid).orElseThrow();
    }

    // Create a new student
    // POST http://localhost:8080/createStudent
    @PostMapping("/createStudent")
    public Student createStudent(@RequestBody Student student) {
        return studentRepo.save(student);
    }

    // Update student details
    // PUT http://localhost:8080/updateStudent/1
    @PutMapping("/updateStudent/{stid}")
    public Student updateStudent(
            @RequestBody Student student,
            @PathVariable Integer stid) {

        Student studentFromDb =
                studentRepo.findById(stid).orElseThrow();

        studentFromDb.setSname(student.getSname());
        studentFromDb.setFee(student.getFee());
        studentFromDb.setCity(student.getCity());

        return studentRepo.save(studentFromDb);
    }

    // Delete a student
    // DELETE http://localhost:8080/deleteStudent/1
    @DeleteMapping("/deleteStudent/{stid}")
    public String deleteStudent(@PathVariable Integer stid) {
        studentRepo.deleteById(stid);
        return "Student deleted successfully with ID: " + stid;
    }
}

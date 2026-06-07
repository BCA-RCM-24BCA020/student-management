import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  students: Student[] = [];

  student: Student = {
    id: 0,
    name: '',
    email: '',
    course: ''
  };

  editMode = false;

  saveStudent() {
    if (this.editMode) {
      const index = this.students.findIndex(
        s => s.id === this.student.id
      );

      if (index !== -1) {
        this.students[index] = { ...this.student };
      }

      this.editMode = false;
    } else {
      this.students.push({
        ...this.student,
        id: Date.now()
      });
    }

    this.resetForm();
  }

  editStudent(student: Student) {
    this.student = { ...student };
    this.editMode = true;
  }

  deleteStudent(id: number) {
    this.students = this.students.filter(
      s => s.id !== id
    );
  }

  resetForm() {
    this.student = {
      id: 0,
      name: '',
      email: '',
      course: ''
    };
  }
}
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule, DragDropModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor() {

    const todo = localStorage.getItem('todoTasks');
    const progress = localStorage.getItem('inProgressTasks');
    const done = localStorage.getItem('doneTasks');

    if (todo) {
      this.todoTasks = JSON.parse(todo);
   }

    if (progress) {
      this.inProgressTasks = JSON.parse(progress);
    }

    if (done) {
      this.doneTasks = JSON.parse(done);
    }

  }
  taskTitle = '';
  taskDescription = '';

  todoTasks: any[] = [];
  inProgressTasks: any[] = [];
  doneTasks: any[] = [];

  addTask() {

    if (this.taskTitle.trim() === '') {
      alert('Please enter task title');
      return;
    }

    this.todoTasks.push({
      title: this.taskTitle,
      description: this.taskDescription
    });

    this.taskTitle = '';
    this.taskDescription = '';
    localStorage.setItem('todoTasks', JSON.stringify(this.todoTasks));
  }

  deleteTask(index: number) {
    this.todoTasks.splice(index, 1);
    localStorage.setItem('todoTasks', JSON.stringify(this.todoTasks));
  }

  editTask(index: number) {

    this.taskTitle = this.todoTasks[index].title;

    this.taskDescription = this.todoTasks[index].description;

    this.todoTasks.splice(index, 1);

  }

  moveToProgress(index: number) {

    this.inProgressTasks.push(this.todoTasks[index]);

    this.todoTasks.splice(index, 1);
    localStorage.setItem('todoTasks', JSON.stringify(this.todoTasks));
    localStorage.setItem('inProgressTasks', JSON.stringify(this.inProgressTasks));

  }

  moveToDone(index: number) {

    this.doneTasks.push(this.inProgressTasks[index]);

    this.inProgressTasks.splice(index, 1);
    localStorage.setItem('inProgressTasks', JSON.stringify(this.inProgressTasks));
    localStorage.setItem('doneTasks', JSON.stringify(this.doneTasks));

  }

  drop(event: CdkDragDrop<any[]>) {

   if (event.previousContainer === event.container) {

     moveItemInArray(
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );

  } else {

    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );

  }

  localStorage.setItem('todoTasks', JSON.stringify(this.todoTasks));
  localStorage.setItem('inProgressTasks', JSON.stringify(this.inProgressTasks));
  localStorage.setItem('doneTasks', JSON.stringify(this.doneTasks));

}

}

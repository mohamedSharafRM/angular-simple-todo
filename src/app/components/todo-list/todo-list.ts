import { Component, OnInit } from '@angular/core';
import { Button } from '../button/button';
import { ITodo, todosData } from '../../interface/itodo';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-todo-list',
  imports: [Button, FormsModule, NgClass],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
})
export class TodoList implements OnInit {

    todoslist : ITodo[] = [];
    newTaskTitle: string = '';

    ngOnInit(): void {
    let savedTasks= localStorage.getItem('todos');
    this.todoslist =  savedTasks ? JSON.parse(savedTasks) : [];
    }



    addTask() {
      if(this.newTaskTitle.trim()) {
        let newTodo:ITodo = {
          id : Date.now(),
          title : this.newTaskTitle,
        }
        this.todoslist.push(newTodo);
    }
      this.newTaskTitle = '';
      localStorage.setItem('todos', JSON.stringify(this.todoslist));
  }

  deleteTask(index: number) {
    this.todoslist.splice(index, 1);
    localStorage.setItem('todos', JSON.stringify(this.todoslist));
  }
}
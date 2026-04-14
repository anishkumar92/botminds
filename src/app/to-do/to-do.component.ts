import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from './todo.interface';


@Component({
    selector: 'app-to-do',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './to-do.component.html',
    styleUrls: ['./to-do.component.css']
})
export class ToDoComponent implements OnInit {
    todoList: Todo[] = [];
    editId: number | null = null;
    newItem: Todo = this.getEmptyTodo();
    editItem!: Todo ;

    ngOnInit(): void {
        this.todoList = [
            {
                id: 1,
                title: "Learn Angular",
                description: "Complete the tutorials",
                isCompleted: false,
                dueDate: new Date("2023-05-10")
            },
            {
                id: 2,
                title: "Build a project",
                description: "Create an application using Angular",
                isCompleted: true,
                dueDate: new Date("2023-06-15")
            }
        ];
    }

    private getEmptyTodo(): Todo {
        return {
            id: 0,
            title: "",
            description: "",
            isCompleted: false,
            dueDate: new Date()
        };
    }

    addTodo(): void {
        if (!this.newItem.title.trim()) {
            return;
        }
        
        const newId = Math.max(0, ...this.todoList.map(t => t.id)) + 1;
        this.todoList.push({
            ...this.newItem,
            id: newId
        });
        this.newItem = this.getEmptyTodo();
    }

    updateTodo(): void {
        if (!this.editItem || !this.editItem.title.trim()) {
            return;
        }

        const index = this.todoList.findIndex(item => item.id === this.editItem?.id);
        if (index !== -1) {
            this.todoList[index] = { ...this.editItem };
        }
        this.cancelEdit();
    }

    editTodo(id: number): void {
        const todoToEdit = this.todoList.find(item => item.id === id);
        if (todoToEdit) {
            this.editId = id;
            this.editItem = { ...todoToEdit };
        }
    }

    deleteTodo(id: number): void {
        this.todoList = this.todoList.filter(item => item.id !== id);
    }

    toggleComplete(todo: Todo): void {
        todo.isCompleted = !todo.isCompleted;
    }

    cancelEdit(): void {
        this.editId = null;
        this.editItem = this.getEmptyTodo();

    }
}
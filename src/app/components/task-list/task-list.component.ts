import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../models/task.interface';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {

  @Input() tasks: Task[] = [];

  @Output() taskDeleted = new EventEmitter<number>();
  @Output() taskCompleted = new EventEmitter<number>();

  onDelete(id: number): void {
    this.taskDeleted.emit(id);
  }

  onToggleComplete(id: number): void {
    this.taskCompleted.emit(id);
  }

  getPriorityClass(priority: string): string {
    const map: Record<string, string> = {
      'Alta': 'priority-alta',
      'Media': 'priority-media',
      'Baja': 'priority-baja'
    };
    return map[priority] || '';
  }

  getPriorityIcon(priority: string): string {
    const map: Record<string, string> = {
      'Alta': '▲',
      'Media': '■',
      'Baja': '▼'
    };
    return map[priority] || '';
  }
}

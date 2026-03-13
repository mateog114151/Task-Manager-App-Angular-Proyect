import { Component, EventEmitter, Output } from '@angular/core';
import { Task } from '../../models/task.interface';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {

  @Output() taskCreated = new EventEmitter<Omit<Task, 'id' | 'completed'>>();

  title: string = '';
  description: string = '';
  priority: 'Alta' | 'Media' | 'Baja' = 'Media';

  priorities: Array<'Alta' | 'Media' | 'Baja'> = ['Alta', 'Media', 'Baja'];

  onSubmit(): void {
    if (!this.title.trim()) return;

    this.taskCreated.emit({
      title: this.title.trim(),
      description: this.description.trim(),
      priority: this.priority
    });

    this.title = '';
    this.description = '';
    this.priority = 'Media';
  }
}

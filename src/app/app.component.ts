import { Component } from '@angular/core';
import { Task } from './models/task.interface';

type FilterType = 'todas' | 'completadas' | 'pendientes';
type SortType  = 'none' | 'prioridad' | 'estado';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  tasks: Task[] = [];
  private nextId = 1;

  activeFilter: FilterType = 'todas';
  activeSort: SortType = 'none';

  filters: Array<{ value: FilterType; label: string }> = [
    { value: 'todas',       label: 'Todas' },
    { value: 'pendientes',  label: 'Pendientes' },
    { value: 'completadas', label: 'Completadas' },
  ];

  // ─── Getters de contadores ───────────────────────────────────────────────
  get totalTasks(): number        { return this.tasks.length; }
  get completedTasks(): number    { return this.tasks.filter(t => t.completed).length; }
  get pendingTasks(): number      { return this.tasks.filter(t => !t.completed).length; }

  // ─── Lista filtrada y ordenada ───────────────────────────────────────────
  get filteredTasks(): Task[] {
    let result = [...this.tasks];

    // Filtro
    if (this.activeFilter === 'completadas') {
      result = result.filter(t => t.completed);
    } else if (this.activeFilter === 'pendientes') {
      result = result.filter(t => !t.completed);
    }

    // Ordenamiento
    const priorityOrder: Record<string, number> = { Alta: 0, Media: 1, Baja: 2 };

    if (this.activeSort === 'prioridad') {
      result.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    } else if (this.activeSort === 'estado') {
      result.sort((a, b) => Number(a.completed) - Number(b.completed));
    }

    return result;
  }

  // ─── Handlers del formulario ─────────────────────────────────────────────
  onTaskCreated(taskData: Omit<Task, 'id' | 'completed'>): void {
    const newTask: Task = {
      id: this.nextId++,
      completed: false,
      ...taskData
    };
    this.tasks = [...this.tasks, newTask];
  }

  // ─── Handlers de la lista ─────────────────────────────────────────────────
  onTaskDeleted(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  onTaskCompleted(id: number): void {
    this.tasks = this.tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
  }

  // ─── Filtros y ordenamiento ──────────────────────────────────────────────
  setFilter(filter: FilterType): void {
    this.activeFilter = filter;
  }

  setSort(sort: SortType): void {
    this.activeSort = this.activeSort === sort ? 'none' : sort;
  }
}

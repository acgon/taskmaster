import { Component, computed, inject, signal } from '@angular/core';
import { TaskListComponent } from "../task-list/task-list.component";
import { TaskService } from '../../../../core/services/task.service';
import { TaskModel } from '../../data/models/task.model';

@Component({
  selector: 'app-task-board',
  imports: [TaskListComponent],
  templateUrl: './task-board.component.html',
  styleUrl: './task-board.component.scss',
})
export class TaskBoardComponent {
  tasks = signal<TaskModel[]>([]);

  todoTasks = computed(() => this.tasks().filter(task => task.status === 'todo'));
  doingTasks = computed(() => this.tasks().filter(task => task.status === 'doing'));
  doneTasks = computed(() => this.tasks().filter(task => task.status === 'done'));

  private readonly taskService = inject(TaskService);

  ngOnInit() {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks.set(tasks);
      console.dir(this.tasks());
    });
  }

  criarTarefa(novaTarefa: TaskModel) {
    this.tasks.update(t => [
      ...t, novaTarefa
    ]);
  }

  avancarTarefa(id: number) {
    const task = this.tasks().find(t => t.id === id);
    if (!task) {
      alert("Ocorreu um erro.");
      return;
    }

    const taskAvancar = { ...task };

    if (taskAvancar.status == 'todo') taskAvancar.status = 'doing';
    else if (taskAvancar.status == 'doing') taskAvancar.status = 'done';

    this.editarTarefa(taskAvancar);
  }

  editarTarefa(editedTask: TaskModel) {
    this.tasks.update(current => current.map(t => 
      t.id === editedTask.id ? editedTask : t
    ));
  }

  apagarTarefa(id: number) {
    this.tasks.update(t => (t.filter(task => task.id !== id)));
  }
}

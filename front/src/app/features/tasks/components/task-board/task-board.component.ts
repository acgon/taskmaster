import { ChangeDetectorRef, Component, inject } from '@angular/core';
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
  tasks: TaskModel[] = [];

  private readonly cdr = inject(ChangeDetectorRef);
  private readonly taskService = inject(TaskService);

  ngOnInit() {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
      this.cdr.detectChanges();
    });
  }
}

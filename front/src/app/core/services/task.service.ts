import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TaskModel } from '../../features/tasks/data/models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5224/api/Tasks'

  getTasks() {
    return this.http.get<TaskModel[]>(this.apiUrl);
  }

  createTask(task: any) {
    return this.http.post<TaskModel>(this.apiUrl, task);
  }
}

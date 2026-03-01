import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProject } from '../models/project.model';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private url = 'http://localhost:3000/api/projects';
  constructor(private _http: HttpClient) {}
  getProjects() {
    return this._http.get<IProject[]>(this.url);
  }
  addProject(project: IProject) {
    return this._http.post<IProject>(this.url, project);
  }
  removeProject(id:String) {
    return this._http.delete(this.url + '/' + id);
  }
}

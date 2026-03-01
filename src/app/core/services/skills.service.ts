import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ISkill } from '../models/skill.model';

@Injectable({
  providedIn: 'root',
})
export class SkillsService {
  url = 'http://localhost:3000/api/skills';
  constructor (private _httpClient: HttpClient) {};
  getSkills() {
    return this._httpClient.get<ISkill[]>(this.url)
  }
  addSkill(skill: ISkill) {
    return this._httpClient.post<ISkill>(this.url, skill);
  }
  removeSkill(id: string) {
    return this._httpClient.delete<ISkill>(this.url + '/' + id);
  }
  updateSkill(data: Partial<ISkill>, id: string) {
    console.log(id);
    return this._httpClient.patch<Partial<ISkill>>(this.url + '/' + id, data);
  }
}

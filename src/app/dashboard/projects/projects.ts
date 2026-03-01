import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IProject } from '../../core/models/project.model';
import { ProjectService } from '../../core/services/project-api.service';
import { NgClass } from '@angular/common';


@Component({
  selector: 'app-projects',
  imports: [NgClass],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class editProjects implements OnInit {
  projects!: IProject[];
  imageUrl!: string
  constructor(private _projectService: ProjectService, private cdr: ChangeDetectorRef) {}
  ngOnInit(): void {
    this._projectService.getProjects().subscribe(data => {
    this.projects = data
    this.cdr.detectChanges()
    //   this.projects = this.projects.map((proj) => {
    //      proj.imageUrl = 'http://localhost:3000/api/projects/' + proj.imageUrl
    //      return proj;
    // })
      console.log(data)
    })
  }
  addProject(title: string, type: string, description: string, imageUrl: string, stacks: string, githubUrl: string) {
    console.log('add proj')
    const stack = stacks.split(" ");
    const project: IProject = {title, type, description, stack, imageUrl, _id: '0', githubUrl};
    this._projectService.addProject(project).subscribe(data => {
      this.projects.push(data);
      this.cdr.detectChanges();
    })
  }
  removeProject(id: String) {
    console.log(id)
    this._projectService.removeProject(id).subscribe(data => {
      this.projects = this.projects.filter((proj) => proj._id != id)
      this.cdr.detectChanges();
    });
  }

}

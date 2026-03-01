import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IProject } from '../../core/models/project.model';
import { ProjectService } from '../../core/services/project-api.service';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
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

}

import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SkillsService } from '../../core/services/skills.service';
import { ISkill } from '../../core/models/skill.model';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  constructor(private _skillService: SkillsService, private cdr: ChangeDetectorRef) {};
  skills!: ISkill[]
  ngOnInit(): void {
    console.log("skills")
    this._skillService.getSkills().subscribe(data => {
      this.skills = data;
      this.cdr.detectChanges();
    })
  }
}

import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SkillsService } from '../../core/services/skills.service';
import { ISkill } from '../../core/models/skill.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class editSkills implements OnInit {
  constructor(private _skillService: SkillsService, private cdr: ChangeDetectorRef) {};
  skills!: ISkill[] | Partial<ISkill>[]
  updateForm!: FormGroup
  ngOnInit(): void {
    this.form = new FormGroup({
      name: new FormControl("", [Validators.required]),
      percent: new FormControl(0, [Validators.required, Validators.max(100), Validators.min(0)])
    })
    this.updateForm = new FormGroup({
      name: new FormControl(""),
      percent: new FormControl(0, [Validators.max(100), Validators.min(0)])
    })
    console.log("skills")
    this._skillService.getSkills().subscribe(data => {
      this.skills = data;
      this.cdr.detectChanges();
    })

  }
  form!: FormGroup; 
  addSkill() {
    console.log("add skill")
    const skill: ISkill = {name: this.form.get('name')!.value, percent: this.form.get('percent')!.value, _id: '0'};
    console.log(skill)
    this._skillService.addSkill(skill).subscribe(data => {
      this.skills.push(data);
      this.cdr.detectChanges()
    });
  }
  removeSkill(id: string) {
    this._skillService.removeSkill(id).subscribe(data => {
      this.skills = this.skills.filter((skill) => skill._id != id);
      this.cdr.detectChanges();
    })
  }

  updateSkill(id: string) {
    let data: Partial<ISkill> = {};
    let name = this.updateForm.get("name")!.value
    let percent = this.updateForm.get("percent")!.value
    if (name.trim())
      data.name = name;
    if (percent)
      data.percent = percent
    this._skillService.updateSkill(data, id).subscribe(data => {
      this.skills = this.skills.map(s => s._id === data._id ? data : s)
      this.cdr.detectChanges()
    });
  } 
}

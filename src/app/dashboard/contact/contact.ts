import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactsService } from '../../core/services/contacts.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class editContact implements OnInit {
  constructor(private _contactService: ContactsService, private _cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.myForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.maxLength(20)]),
      email: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$')]),
      message: new FormControl('', Validators.required)

    })
  }
  invalidForm = false;
  contactSubmitted = false;
  myForm!: FormGroup;
  onSubmit() {
    console.log(this.myForm);
    if (!this.myForm.valid) {
      this.invalidForm = true;
    }
    else {
      console.log("valid")
      this.invalidForm = false
      this._contactService.createContact(this.myForm.value).subscribe(data => {
        this.contactSubmitted = true;
        console.log(data)
        // this.contactSubmitted = 'contact submitted'
        setTimeout(() => {
          this.contactSubmitted = false;
          this._cdr.detectChanges();
        }, 3000)
        this._cdr.detectChanges();
      })
    }
  }
}

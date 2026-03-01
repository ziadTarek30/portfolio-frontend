import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IContact } from '../models/contact.model';

@Injectable({
  providedIn: 'root',
})
export class ContactsService {
  private url = 'http://localhost:3000/api/contacts';
  constructor(private _http: HttpClient) {}
  createContact(contact: IContact) {
    return this._http.post<IContact>(this.url, contact);
  }
}

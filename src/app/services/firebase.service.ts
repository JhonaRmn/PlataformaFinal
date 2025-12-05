import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  private imageUrl = 'https://firebasestorage.googleapis.com/v0/b/tu-proyecto.appspot.com/o/fashion-model.jpg?alt=media';

  constructor(private http: HttpClient) { }

  getImageUrl(): string {
    return this.imageUrl;
  }
}
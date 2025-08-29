import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Breed, CatImage } from '../models/cat.model';

@Injectable({
  providedIn: 'root'
})
export class CatService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  getAllBreeds(): Observable<Breed[]> {
    return this.http.get<Breed[]>(`${this.apiUrl}/cats`);
  }

  getBreedById(id: string): Observable<Breed> {
    return this.http.get<Breed>(`${this.apiUrl}/cats/${id}`);
  }

  searchBreeds(query: string): Observable<Breed[]> {
    return this.http.get<Breed[]>(`${this.apiUrl}/cats/search?q=${query}`);
  }

  getImagesByBreedId(breedId: string): Observable<CatImage[]> {
    return this.http.get<CatImage[]>(`${this.apiUrl}/images/${breedId}`);
  }
}
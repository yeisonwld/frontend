import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CatService } from '../../services/cat.service';
import { Breed } from '../../models/cat.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {
  breeds: Breed[] = [];
  filteredBreeds: Breed[] = [];
  searchTerm: string = '';
  loading: boolean = true;
  error: string | null = null;

  constructor(private catService: CatService) {}

  ngOnInit(): void {
    this.loadBreeds();
  }

  loadBreeds(): void {
    this.loading = true;
    this.catService.getAllBreeds().subscribe({
      next: (data) => {
        this.breeds = data;
        this.filteredBreeds = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar las razas de gatos. Por favor, intente de nuevo más tarde.';
        this.loading = false;
        console.error('Error loading breeds:', err);
      }
    });
  }

  search(): void {
    if (!this.searchTerm.trim()) {
      this.filteredBreeds = this.breeds;
      return;
    }

    const term = this.searchTerm.toLowerCase().trim();
    this.filteredBreeds = this.breeds.filter(breed => 
      breed.name.toLowerCase().includes(term) || 
      breed.description?.toLowerCase().includes(term) ||
      breed.origin?.toLowerCase().includes(term) ||
      breed.temperament?.toLowerCase().includes(term)
    );
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CatService } from '../../services/cat.service';
import { Breed, CatImage } from '../../models/cat.model';

@Component({
  selector: 'app-breed-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './breed-details.html',
  styleUrl: './breed-details.scss'
})
export class BreedDetails implements OnInit {
  breedId: string = '';
  breed: Breed | null = null;
  images: CatImage[] = [];
  loading: boolean = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private catService: CatService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.breedId = id;
        this.loadBreedDetails();
        this.loadBreedImages();
      } else {
        this.error = 'ID de raza no encontrado';
        this.loading = false;
        this.router.navigate(['/']);
      }
    });
  }

  loadBreedDetails(): void {
    this.loading = true;
    this.catService.getBreedById(this.breedId).subscribe({
      next: (data) => {
        this.breed = data;
        this.loadBreedImages();
      },
      error: (err) => {
        this.error = 'Error al cargar los detalles de la raza. Por favor, intente de nuevo más tarde.';
        this.loading = false;
        console.error('Error fetching breed details:', err);
      }
    });
  }

  loadBreedImages(): void {
    this.catService.getImagesByBreedId(this.breedId).subscribe({
      next: (data) => {
        this.images = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar las imágenes. Por favor, intente de nuevo más tarde.';
        this.loading = false;
        console.error('Error fetching breed images:', err);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}

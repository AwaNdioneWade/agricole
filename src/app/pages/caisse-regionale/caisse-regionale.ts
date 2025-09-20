import { Component, EventEmitter, Output, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-caisse-regionale',
  imports: [CommonModule],
  templateUrl: './caisse-regionale.html',
  styleUrl: './caisse-regionale.css'
})
export class CaisseRegionale implements OnInit, OnDestroy {
  @Output() closeModal = new EventEmitter<void>();
  
  currentSlide = 0;
  private intervalId: any;
  
  images = [
    {
      src: 'assets/images/img1.jpg',
      alt: 'Image 1'
    },
    {
      src: 'assets/images/img2.jpg',
      alt: 'Image 2'
    },
    {
      src: 'assets/images/img3.jpg',
      alt: 'Image 3'
    }
  ];

  ngOnInit() {
    console.log('Images loaded:', this.images); // Debug
    console.log('Current slide on init:', this.currentSlide); // Debug
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000); // Change d'image toutes les 5 secondes
  }

  stopAutoSlide() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.images.length;
    console.log('Current slide:', this.currentSlide); // Debug
    console.log('Transform:', this.currentSlide * -33.333 + '%'); // Debug transformation
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  onCloseModal() {
    this.closeModal.emit();
  }
}

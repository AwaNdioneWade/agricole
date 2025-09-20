import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CaisseRegionale } from '../../pages/caisse-regionale/caisse-regionale';

@Component({
  selector: 'app-form-search-caisse',
  imports: [CommonModule, CaisseRegionale],
  templateUrl: './form-search-caisse.html',
  styleUrl: './form-search-caisse.css'
})
export class FormSearchCaisse {
  showClearIcon = false;
  inputValue = '';
  isDropdownOpen = false;
  selectedValue = '';
  isFormValid = false;
  validationMessage = '';
  showModal = false;

  constructor(private router: Router) {}

  caisseOptions = [
    { value: '', label: 'Choisissez une caisse régionale' },
    { value: 'alpes-provence', label: 'Alpes Provence' },
    { value: 'alsace-vosges', label: 'Alsace Vosges' },
    { value: 'anjou-maine', label: 'Anjou Maine' },
    { value: 'aquitaine', label: 'Aquitaine' },
    { value: 'atlantique-vendee', label: 'Atlantique Vendée' },
    { value: 'basse-normandie', label: 'Basse Normandie' },
    { value: 'bretagne', label: 'Bretagne' },
    { value: 'centre-france', label: 'Centre France' },
    { value: 'centre-loire', label: 'Centre Loire' },
    { value: 'champagne-bourgogne', label: 'Champagne Bourgogne' },
    { value: 'charente-perigord', label: 'Charente Périgord' },
    { value: 'cotes-darmor', label: 'Côtes d\'Armor' },
    { value: 'finistere', label: 'Finistère' },
    { value: 'franche-comte', label: 'Franche Comté' },
    { value: 'guadeloupe', label: 'Guadeloupe' },
    { value: 'guyane', label: 'Guyane' },
    { value: 'haute-normandie', label: 'Haute Normandie' },
    { value: 'ile-de-france', label: 'Ile de France' },
    { value: 'languedoc', label: 'Languedoc' },
    { value: 'loire-bretagne', label: 'Loire Bretagne' },
    { value: 'lorraine', label: 'Lorraine' },
    { value: 'martinique', label: 'Martinique' },
    { value: 'mayotte', label: 'Mayotte' },
    { value: 'morbihan', label: 'Morbihan' },
    { value: 'nord-de-france', label: 'Nord de France' },
    { value: 'normandie-seine', label: 'Normandie Seine' },
    { value: 'pays-de-la-loire', label: 'Pays de la Loire' },
    { value: 'picardie', label: 'Picardie' },
    { value: 'poitou-charentes', label: 'Poitou Charentes' },
    { value: 'provence-cote-dazur', label: 'Provence Côte d\'Azur' },
    { value: 'pyrenees-gascogne', label: 'Pyrénées Gascogne' },
    { value: 'reunion', label: 'Réunion' },
    { value: 'rhone-alpes', label: 'Rhône Alpes' },
    { value: 'saint-pierre-et-miquelon', label: 'Saint Pierre et Miquelon' },
    { value: 'savoie', label: 'Savoie' },
    { value: 'sud-mediterranee', label: 'Sud Méditerranée' },
    { value: 'touraine-poitou', label: 'Touraine Poitou' },
    { value: 'val-de-france', label: 'Val de France' }
  ];

  onInputChange(event: any) {
    this.inputValue = event.target.value;
    this.showClearIcon = this.inputValue.length > 0;
    this.validateForm();
  }

  clearInput() {
    this.inputValue = '';
    this.showClearIcon = false;
    this.validateForm();
    const input = document.getElementById('caisse') as HTMLInputElement;
    if (input) {
      input.focus();
    }
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  selectOption(value: string, label: string) {
    this.selectedValue = value;
    this.isDropdownOpen = false;
    this.validateForm();
  }

  getSelectedLabel(): string {
    const selectedOption = this.caisseOptions.find(option => option.value === this.selectedValue);
    return selectedOption ? selectedOption.label : '';
  }

  validateForm() {
    const hasValidInput = this.inputValue.trim().length >= 5; // Code postal minimum 5 caractères
    const hasValidSelection = this.selectedValue !== '';
    
    this.isFormValid = hasValidInput || hasValidSelection;
    
    if (!this.isFormValid) {
      this.validationMessage = 'Veuillez saisir un code postal (5 caractères minimum) ou choisir une caisse régionale';
    } else {
      this.validationMessage = '';
    }
  }

  validatePostalCodeForm() {
    const hasValidInput = this.inputValue.trim().length >= 5;
    
    if (!hasValidInput) {
      this.validationMessage = 'Veuillez saisir un code postal valide (5 caractères minimum)';
    } else {
      this.validationMessage = '';
    }
    
    return hasValidInput;
  }

  validatePostalCode() {
    const hasValidInput = this.inputValue.trim().length >= 5; // Code postal minimum 5 caractères
    return hasValidInput;
  }

  onSubmit(event: Event) {
    if (event) {
      event.preventDefault(); // Empêcher le rechargement de la page
    }
    console.log('onSubmit called, inputValue:', this.inputValue);
    
    // Valider spécifiquement le code postal pour l'ouverture du modal
    if (this.validatePostalCodeForm()) {
      console.log('Postal code is valid, opening modal');
      this.showModal = true;
    } else {
      console.log('Postal code is invalid');
    }
  }

  closeModal() {
    this.showModal = false;
  }

  // Méthode de test pour vérifier l'ouverture du modal
  testModal() {
    console.log('Test modal opening');
    this.showModal = true;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.custom-select-container')) {
      this.isDropdownOpen = false;
    }
  }
}

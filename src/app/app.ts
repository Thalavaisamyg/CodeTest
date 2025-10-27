import { CommonModule } from '@angular/common';
import { Component, signal, NO_ERRORS_SCHEMA } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  schemas: [NO_ERRORS_SCHEMA],
})
export class App {
  protected readonly title = signal('monthly-premium-calculate');
  deathPremium: any;
  occupationRating: any;
   profileForm = new FormGroup({
    name: new FormControl('', Validators.required),
    age: new FormControl('', Validators.required),
    dob: new FormControl('', Validators.required),
    occupation: new FormControl('', Validators.required),
    sumIsured: new FormControl('', Validators.required),
  });
  occupationList = [
    {value: "Cleaner", label: "Cleaner"},
    {value: "Doctor", label: "Doctor"},
    {value: "Author", label: "Author"},
    {value: "Farmer", label: "Farmer"},
    {value: "Mechanic", label: "Mechanic"},
    {value: "Florist", label: "Florist"},
    {value: "Other", label: "Other"},
  ]
  rating = [
    {value: 1.5, label: "Professional"},
    {value: 2.25, label: "White Collar"},
    {value: 11.50, label: "Light Manual"},
    {value: 31.75, label: "Heavy Manual"}
  ]

   occupationRatingList = [
    {value: "Cleaner", label: "Light Manual"},
    {value: "Doctor", label: "Professional"},
    {value: "Author", label: "White Collar"},
    {value: "Farmer", label: "Heavy Manual"},
    {value: "Mechanic", label: "Heavy Manual"},
    {value: "Florist", label: "Light Manual"},
    {value: "Other", label: "Heavy Manual"},
  ]
  constructor(){

  }
  onSelectionChange(event: any){
    const selectedOccupation = event.target.value;
    const occupation = this.occupationRatingList.length > 0 ? this.occupationRatingList.find(x=>x.value === selectedOccupation) : null;
    this.occupationRating = occupation ? this.rating.find(x=>x.label === occupation['label']) : null;
    this.calculatePremium();
  }

  calculatePremium(){
    if(this.profileForm.valid){
      const age = Number(this.profileForm.get('age')?.value);
      const rating = Number(this.profileForm.get('sumIsured')?.value);
     this.deathPremium = (rating*this.occupationRating.value*age)/1000*12;
    } else{
      alert('Please enter the all fields!!')
    }
  
  }

}

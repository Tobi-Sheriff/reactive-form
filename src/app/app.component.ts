import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, FormArray } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'reactive-form';
  myForm!: FormGroup;
  lists: any[] = [];
  forbiddenNames = ['Chris', 'Anna'];

  ngOnInit(): void {
    this.myForm = new FormGroup({
      'firstName': new FormControl('', [Validators.required, this.forbiddenNamesValidator.bind(this)]),
      'lastName': new FormControl('', Validators.required),
      'radio': new FormControl('male'),
      'hobbies': new FormArray([])
    });
  }

  get hobbies() {
    // return <FormArray>this.myForm.get('hobbies');
    return this.myForm.get('hobbies') as FormArray;
  }

  addHobby() {
    const control = new FormControl('', Validators.required);
    this.hobbies.push(control);
  }

  forbiddenNamesValidator(control: FormControl): { [s: string]: boolean } {
    if (this.forbiddenNames.indexOf(control.value) !== -1) {
      return { 'nameIsForbidden': true };
    }
    return {};
  }

  onSubmit() {
    console.log(this.myForm);
    this.lists.push(this.myForm.value);
  }
}

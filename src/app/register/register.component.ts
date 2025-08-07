import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../shared/auth-service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  imports: [CommonModule, ReactiveFormsModule]
})

export class SignUpComponent implements OnInit {

  signupForm: FormGroup;

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    this.signupForm = new FormGroup({
      'email': new FormControl('', [Validators.required, Validators.email]),
      'password': new FormControl('', [Validators.required, Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{6,}$')]),
      'confirmPassword': new FormControl('', [Validators.required])
    },
    { validators: SignUpComponent.passwordsMatchValidator })
  }

  static passwordsMatchValidator(group: FormGroup): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  get email() {
        return this.signupForm.get('email')!;
    }

    get password() {
        return this.signupForm.get('password')!;
    }

    get confirmPassword() {
        return this.signupForm.get('confirmPassword')!;
    }

  onSubmit(){
    if(this.signupForm.valid) {
      this.authService.signupUser(this.signupForm.value.email, this.signupForm.value.password);
    }

  }
}

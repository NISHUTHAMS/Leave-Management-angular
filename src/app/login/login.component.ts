import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../services/employee.service';
import { Router } from '@angular/router';
import { LoginModel } from '../model/Employee.model';

@Component({
  selector: 'app-login',
  imports:[FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginObj: LoginModel = new LoginModel();

  employeeService = inject(EmployeeService)
  router =inject(Router)

  OnLogin() {
  this.employeeService.onlogin(this.loginObj).subscribe({
    next: (result: any) => {
      if (result.result) {
        alert("Login Success");
        localStorage.setItem('leaveUser', JSON.stringify(result.data));
        this.router.navigateByUrl("/dashboard");
      } else {
        alert(result.message);
      }
    },
    error: () => {
      alert("API error");
    }
  });
}


  }
 

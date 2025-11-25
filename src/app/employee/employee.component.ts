import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
import { APIResponceModel, EmployeeList, EmployeeModel } from '../model/Employee.model';
import { AsyncPipe, CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule,AsyncPipe,FormsModule],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {

  employeeService = inject(EmployeeService);

  employeeList: EmployeeList[] = [];

  @ViewChild("newModal") newModel!: ElementRef;
  employeeObj:EmployeeModel = new EmployeeModel();

  deptList$:Observable<any[]> = new Observable<any[]>;
  roleList$:Observable<any[]> = new Observable<any[]>;


  ngOnInit(): void {
    this.getEmployees();
    this.deptList$=this.employeeService.getDept();
    this.roleList$=this.employeeService.getRole();
  }

  getEmployees() {
    this.employeeService.getAllEmployees().subscribe({
      next: (response: APIResponceModel) => {
        this.employeeList = response.data;
      },
      error: () => { }
    });
  }

  openModel() {
    if (this.newModel) {
      this.newModel.nativeElement.style.display = "block";
    }
  }

  closeModel() {
    if (this.newModel) {
      this.newModel.nativeElement.style.display = "none";
    }
  }

  onSaveEmployee(){
    this.employeeService.onSaveNewEmp(this.employeeObj).subscribe({
      next:(res:any)=>{
        if(res.result){
          this.getEmployees();
          alert("Employee Created Scucess")
       }else{
        alert(res.message)
       }
        

      },
      error:()=>{

      }

    })
  }
}

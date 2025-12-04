import { Component, OnInit, ViewChild, ElementRef, inject, ChangeDetectorRef } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
import { EmployeeList, EmployeeModel } from '../model/Employee.model';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {

  

  employeeService = inject(EmployeeService);
  private cdr = inject(ChangeDetectorRef);

  employeeList: EmployeeList[] = [];
  employeeObj: EmployeeModel = new EmployeeModel();
  editObj: EmployeeModel = new EmployeeModel();

  deptList$: Observable<any[]> = new Observable<any[]>();
  roleList$: Observable<string[]> = new Observable<string[]>();

  @ViewChild('newModal') newModal!: ElementRef;
  @ViewChild('editModal') editModal!: ElementRef;

  newModalInstance!: Modal;
  editModalInstance!: Modal;

  ngOnInit(): void {
    this.getEmployees();
    this.deptList$ = this.employeeService.getDept();
    this.roleList$ = this.employeeService.getRole();
  }

  
  getEmployees() {
  this.employeeService.getAllEmployees().subscribe({
    next: (res: any) => {
      console.log('Employee list:', res.data); 
      this.employeeList = res.data;
    },
    error: (err) => console.error('Error fetching employees', err)
  });
}


  
  openModel() {
    this.employeeObj = new EmployeeModel();
    this.newModalInstance = new Modal(this.newModal.nativeElement);
    this.newModalInstance.show();
  }

  closeModel() {
    this.newModalInstance.hide();
  }

  onSaveEmployee() {
    this.employeeService.onSaveNewEmp(this.employeeObj).subscribe({
      next: (res: any) => {
        if (res.result) {
          alert("Employee Created Successfully");
          this.getEmployees(); 
          this.closeModel();
        } else {
          alert(res.message);
        }
      },
      error: (err) => console.error('Error adding employee', err)
    });
  }

  
  openEdit(item: EmployeeList) {
    this.editObj = {
      employeeId: item.employeeId,
      employeeName: item.employeeName,
      contactNo: item.contactNo,
      emailId: item.emailId,
      deptId: item.deptId,   
      password: "",          
      role: item.role,
      gender: item.gender || ''
    };

    this.editModalInstance = new Modal(this.editModal.nativeElement);
    this.editModalInstance.show();
  }

  closeEdit() {
    this.editModalInstance.hide();
  }

  updateEmployee() {
    console.log('Updating employee:', this.editObj); // Debug

    this.employeeService.updateEmployee(this.editObj).subscribe({
      next: (res: any) => {
        if (res.result) {
          alert("Employee Updated Successfully");
          this.getEmployees();       
          this.cdr.detectChanges();  
          this.closeEdit();
        } else {
          alert(res.message);
        }
      },
      error: (err) => console.error('Error updating employee', err)
    });
  }

  
  onDeleteEmployee(id: number) {
  console.log('Deleting employee id:', id);

  if (confirm("Do you really want to delete this employee?")) {
    this.employeeService.deleteEmployee(id).subscribe({
      next: (res: any) => {
        console.log('Delete response:', res);

        if (res.result) {
          alert("Employee Deleted Successfully");
          this.getEmployees(); // Refresh table
        } else {
          alert("Delete failed: " + res.message);
        }
      },
      error: (err) => console.error('Error deleting employee', err)
    });
  }
}

}

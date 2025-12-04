import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { EmployeeService } from '../services/employee.service';

// Declare Bootstrap
declare var bootstrap: any;

@Component({
  selector: 'app-leave',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgClass, DatePipe],
  templateUrl: './leave.component.html',
  styleUrl: './leave.component.css'
})
export class LeaveComponent {

  @ViewChild('addLeaveModal') addLeaveModal!: ElementRef;
  modalInstance: any;

  // Leave lists
  leaveList: any[] = [];        // My leaves
  pendingList: any[] = [];      // Pending approval list

  currentTabName: string = 'myLeave';

  constructor(private employeeService: EmployeeService) {}

  // Form
  leaveForm = new FormGroup({
    leaveId: new FormControl(0),
    employeeId: new FormControl(0),
    fromDate: new FormControl(''),
    toDate: new FormControl(''),
    noOfDays: new FormControl(''),
    leaveType: new FormControl(''),
    details: new FormControl(''),
    isApproved: new FormControl(null),
  });

  ngOnInit() {
    const data = localStorage.getItem('leaveUser');
    if (data) {
      const parsed = JSON.parse(data);
      this.leaveForm.controls['employeeId'].setValue(Number(parsed.employeeId));
    }

    this.loadLeaves();
    this.GetAllLeaves();
  }

  ngAfterViewInit() {
    this.modalInstance = new bootstrap.Modal(this.addLeaveModal.nativeElement);
  }

  changeTab(tabname: string) {
    this.currentTabName = tabname;
  }

  openModel() {
    this.modalInstance.show();
  }

  closeModel() {
    this.modalInstance.hide();
  }

  // LOAD MY LEAVES
  loadLeaves() {
    const empId = Number(this.leaveForm.controls['employeeId'].value ?? 0);

    this.employeeService.getAlleavesByEmpId(empId).subscribe((res: any) => {
      this.leaveList = res.data || [];
    });
  }

  // SAVE LEAVE REQUEST
  Onsave() {
    this.employeeService.onAddLeave(this.leaveForm.value).subscribe((res: any) => {
      this.closeModel();
      this.loadLeaves();
      this.GetAllLeaves();
    });
  }

  // LOAD PENDING REQUESTS
  GetAllLeaves() {
    this.employeeService.GetAllLeaves().subscribe((res: any) => {
      this.pendingList = res.data.filter((m: any) => m.isApproved === null) || [];
    });
  }

  // APPROVE
  ApproveLeave(id: number) {
    this.employeeService.ApproveLeave(id).subscribe({
      next:()=>{
        this.GetAllLeaves();

      }
    })
  }

  // REJECT
  RejectLeave(id: number) {
    this.employeeService.RejectLeave(id).subscribe({
      next:()=>{
        this.GetAllLeaves();

      }
    })
    
  }

}

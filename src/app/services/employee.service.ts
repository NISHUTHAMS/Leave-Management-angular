import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { APIResponseModel } from '../model/Employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private baseUrl = "https://freeapi.miniprojectideas.com/api/EmployeeLeave";

  constructor(private http: HttpClient) { }

  
  onlogin(obj: any) {
    return this.http.post(`${this.baseUrl}/Login`, obj);
  }

  
  getAllEmployees(): Observable<APIResponseModel> {
    return this.http.get<APIResponseModel>(`${this.baseUrl}/GetEmployees`);
  }

  getDept(): Observable<any[]> {
    return this.http.get(`${this.baseUrl}/GetDepartments`).pipe(
      map((res: any) => res.data)
    );
  }

  getRole(): Observable<any[]> {
    return this.http.get(`${this.baseUrl}/GetAllRoles`).pipe(
      map((res: any) => res.data)
    );
  }

  onSaveNewEmp(obj: any) {
    return this.http.post(`${this.baseUrl}/CreateEmployee`, obj);
  }

  updateEmployee(obj: any) {
    return this.http.put(`${this.baseUrl}/UpdateEmployee`, obj);
  }

  
  deleteEmployee(empId: number) {
    
    return this.http.delete(`${this.baseUrl}/DeleteEmployee?id=${empId}`);
  }

  
  GetAllLeaves(): Observable<APIResponseModel> {
    return this.http.get<APIResponseModel>(`${this.baseUrl}/GetAllLeaves`);
  }

  onAddLeave(data: any) {
    return this.http.post(`${this.baseUrl}/AddLeave`, data);
  }

  getAlleavesByEmpId(empId: number): Observable<APIResponseModel> {
    return this.http.get<APIResponseModel>(`${this.baseUrl}/GetAllLeavesByEmployeeId?id=${empId}`);
  }

  GetLeavesForApprovalBySuperwiserId(empId: number): Observable<APIResponseModel> {
    return this.http.get<APIResponseModel>(`${this.baseUrl}/GetLeavesForApprovalBySuperwiserId?id=${empId}`);
  }

  ApproveLeave(leaveId: number): Observable<APIResponseModel> {
    return this.http.get<APIResponseModel>(`${this.baseUrl}/ApproveLeave?id=${leaveId}`);
  }

  RejectLeave(leaveId: number): Observable<APIResponseModel> {
    return this.http.get<APIResponseModel>(`${this.baseUrl}/RejectLeave?id=${leaveId}`);
  }

}

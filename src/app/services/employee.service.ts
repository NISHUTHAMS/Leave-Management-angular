import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { APIResponceModel } from '../model/Employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private http : HttpClient) { }

  onlogin(obj:any){
    return this.http.post("https://freeapi.miniprojectideas.com/api/EmployeeLeave/Login",obj)
    
  }

  getAllEmployees() :Observable<APIResponceModel>{
    return this.http.get <APIResponceModel>("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetEmployees");
  }

  getDept(){
    return this.http.get("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetDepartments").pipe (
      map((res:any)=>res.data)
      );
  }

  getRole(){
    return this.http.get("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetAllRoles").pipe (
      map((res:any)=>res.data)
      );
  }

  onSaveNewEmp(obj:any){
    return this.http.post("https://freeapi.miniprojectideas.com/api/EmployeeLeave/CreateEmployee",obj)
    
  }
}

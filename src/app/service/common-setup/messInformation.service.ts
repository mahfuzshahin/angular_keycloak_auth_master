import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {catchError, Observable, of} from "rxjs";
import {ToastrService} from "ngx-toastr";
import {environment} from "../../../environment/environment";
import {MessInformation} from "../../model/common-setup/messInformation";
@Injectable({
  providedIn: 'root',
})
export class MessInformationService {
  constructor(private httpClient: HttpClient, private toastr: ToastrService) {}
  getMessInformation(){
    return this.httpClient.get(environment.api_url +'/mess/information').pipe(catchError((error: any, caught: Observable<any>): Observable<any> => {
      console.log(error)
      if(error.status === 404){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }));
  }

  getAddressTypeActive(){
    return this.httpClient.get(environment.api_url +'/mess/information/active').pipe(catchError((error: any, caught: Observable<any>): Observable<any> => {
      if(error.status === 404){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }));
  }

  postMessInformation(messInformation: MessInformation){
    const headers = { 'content-type': 'application/json'};
    const body=JSON.stringify(messInformation);
    return this.httpClient.post(environment.api_url +'/mess/information', body,{'headers':headers}).pipe(catchError((error:any, caught:Observable<any>):Observable<any> =>{
      if(error.status === 406){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of()
    }))
  }
  putMessInformation(messInformation: MessInformation, id:any){
    const headers = {'content-type': 'application/json'};
    const body = JSON.stringify(messInformation);
    return this.httpClient.put<any>(environment.api_url +'/mess/information?id='+id,body,{'headers':headers}).pipe(catchError((error:any, caught:Observable<any>):Observable<any> =>{
      if(error.status === 406){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }))
  }
  deleteMessInformation(id:any){
    return this.httpClient.delete(
      environment.api_url +'/mess/information',
      {
        params: {
          id: id,
        },
      }
    ).pipe(catchError((error: any, caught: Observable<any>): Observable<any> => {
      if(error.status === 406){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }));
  }
}

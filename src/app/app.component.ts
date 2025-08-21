import {Component, OnInit} from '@angular/core';
import {RoleService} from "./utility/role.service";
import {Observable, of} from "rxjs";

declare var $: any;
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title = 'Meal Management';
  isLoggedIn$!: Observable<boolean>;
  isLoggedInNegated$!: Observable<boolean>;
  constructor(private roleService: RoleService) {
  }
  ngOnInit(){
    this.authLogin();
  }

  goToTop() {
    $('body,html').animate({ scrollTop: 0 }, 1000);
    return false;
  }
  authLogin() {
    if(this.roleService.hasRole('account-portal-ui')){
      this.isLoggedIn$ = of(true);
    }else{
      this.isLoggedIn$ = of(false);
    }
  }
}

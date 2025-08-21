import {Component, OnInit, ViewChild} from '@angular/core';
import {NgForm} from "@angular/forms";
import {MessInformation} from "../model/common-setup/messInformation";
import {Title} from "@angular/platform-browser";
import {MessInformationService} from "../service/common-setup/messInformation.service";
import {ToastrService} from "ngx-toastr";
import Swal from "sweetalert2";
@Component({
  selector: 'app-mess-information',
  templateUrl: './mess-information.component.html',
  styleUrl: './mess-information.component.css'
})
export class MessInformationComponent implements OnInit{
  @ViewChild('myForm') form: NgForm | undefined;
  messInformation:any = new MessInformation();
  mess_informations: any = [];
  isSaveButton: boolean = true;
  isUpdateButton: boolean = false;

  loading: boolean = false;
  formSubmitted: boolean = false;

  constructor(private titleService: Title,
              private messInformationService: MessInformationService,
              private toastr: ToastrService) {
    this.titleService.setTitle('Transaction Type');
  }

  ngOnInit() {
    this.getMessInformation()
  }

  getMessInformation() {
    this.messInformationService.getMessInformation().subscribe((response: any) => {
      this.mess_informations = response.data;
    })
  }

  postMessInformation() {
    this.formSubmitted = true;
    if (!this.form?.valid) {
      this.toastr.error('Please fill out the form correctly before submitting.');
      return;
    }
    this.loading = true;
    this.messInformation.active = true;
    this.messInformationService.postMessInformation(this.messInformation).subscribe((response: any) => {
      this.loading = false;
      if (response.status) {
        this.messInformation = new MessInformation();
        this.form?.resetForm(this.messInformation);
        this.toastr.success(response.message)
        this.mess_informations.push(response.data);
        this.formSubmitted = false;
      }
    })
  }

  putMessInformation() {
    this.formSubmitted = true;
    if (!this.form?.valid) {
      this.toastr.error('Please fill out the form correctly before submitting.');
      return;
    }
    this.loading = true;
    this.messInformationService.putMessInformation(this.messInformation, this.messInformation.id).subscribe((response: any) => {
      this.loading = false;
      if (response.status) {
        this.toastr.success(response.message);
        let indexToUpdate = this.mess_informations.findIndex((item: MessInformation) => item.id === this.messInformation.id);
        this.mess_informations[indexToUpdate] = response.data;
        this.messInformation = new MessInformation();
        this.form?.resetForm(this.messInformation);
        this.isUpdateButton = false;
        this.isSaveButton = true;
        this.formSubmitted = false;
      }
    });
  }
  cancelMessInformation() {
    this.messInformation = new MessInformation();
    this.form?.resetForm(this.messInformation);
    this.isSaveButton = true;
    this.isUpdateButton = false;
    this.formSubmitted = false;
  }
  editMessInformation(collection_type: any) {
    this.messInformation = collection_type;
    this.isUpdateButton = true;
    this.isSaveButton = false;
  }

  deleteMessInformation(collection_type: any) {
    Swal.fire({
      title: 'Transaction Type Delete',
      text: 'Are you want to delete this Transaction Type.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    }).then((result: any) => {
      if (result.value) {
        this.messInformationService.deleteMessInformation(collection_type.id).subscribe((response:any) => {
          if(response.status){
            this.mess_informations = this.mess_informations.filter((item: any)  => item !== collection_type);
            this.toastr.success(response.message)
          }
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        this.toastr.warning('Cancel')
      }
    });
  }
}

import { Component } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { GetServiceService } from '../../_services/getService.service';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css'
})
export class AddUserComponent {
  Clients: any;
  model: any = [];
  userlist: any = [];
  token: any;
  userId = 0;
  ClientName: any;
  clientId: any;
  userlistId: any;
  selectedFile: any;
  logoPreview: any;
  backgroundFile: any;
  backgroundPreview: any;
  constructor(
    private service: GetServiceService,
    private toastr: ToastrService, private route: ActivatedRoute,
    private http: HttpClient
  ) {
    // this.token = localStorage.getItem('user');
    // this.token = '5b0f4636-eaec-4c4f-9900-ce49f5e3eea1'
    // const data = JSON.parse(this.token);
    //  this.clientId = data.ClientId;
    // console.log(this.clientId);
    // this.clientId = "4145a60d-474a-43fd-a88f-bb7d26a96847"
  }

  ngOnInit(): void {
    this.model.IsAdmin = '';
    this.model.status = false;
    this.userId = 0;
    this.model.clientId = 0;
    debugger
    this.userlistId = localStorage.getItem('id')
    this.GetUers(this.userlistId);
    //this.GetUserProfile()
  }

  GetUers(token: any) {
    debugger
    this.service.getUsersByClientId(token).subscribe({
      next: (response: any) => {
        this.userlist = response.Users;
        this.ClientName = response.ClientName;
      },
      error: (err: any) => {
        console.log(err)
      },
    });
  }

  // GetUserProfile(userid:any) {
  //   // this.service.getUserProfileImage(userid).subscribe({
  //   //   next: (res: any) => {
  //   //     debugger
  //   //     return res;
  //   //     console.log(res)
  //   //   },
  //   //   error: (err: any) => {
  //   //     console.log(err)
  //   //     debugger
  //   //     return err.message ;
  //   //   }
  //   // })
  //   return 'df';
  // }

  onFileSelected(event: any) {
    debugger
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.selectedFile = file;
        this.logoPreview = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  getUserProfileImage(userId: string): Observable<string> {
    return this.http.get(`http://127.0.0.1:8000/getUserProfileImage/${userId}`, {
      responseType: 'blob'
    }).pipe(
      map((blob: Blob) => {
        const objectURL = URL.createObjectURL(blob);
        return objectURL;
      }),
      catchError((error) => {
        console.error("Error fetching profile image:", error);
        return of('assets/default-avatar.png');
      })
    );
  }



  AddUpdateUsers() {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (
      this.model.name == null ||
      this.model.name == undefined ||
      this.model.name.trim() == ''
    ) {
      this.toastr.warning('Please enter name ', 'Warning');
      return;
    }

    if (
      this.model.email == null ||
      this.model.email == undefined ||
      this.model.email == '' ||
      this.model.email.trim() == ''
    ) {
      this.toastr.warning('Please enter email', 'Warning');
      return;
    }
    if (!emailPattern.test(this.model.email)) {
      this.toastr.warning('Please enter a valid email address.', 'Warning');
      return;
    }
    debugger
    if (
      this.model.IsAdmin === null || this.model.IsAdmin === "" || this.model.IsAdmin === undefined
    ) {
      this.toastr.warning('Please select Role ', 'Warning');
      return;
    }

    debugger;
    var obj: any = {};
    obj.UserId = this.userId;
    obj.UserName = this.model.name;
    obj.UserEmail = this.model.email;
    obj.Password = this.model.password
    obj.ClientId = this.userlistId;
    obj.Status = this.model.status;
    obj.Admin = this.model.IsAdmin;
    // obj.ProfileImage = this.model.ProfileImage;
    obj.ProfileImage = this.selectedFile;


    this.service.AddUpdateUsers(obj).subscribe({
      next: (res: any) => {
        debugger;
        if (obj.UserId === 0) {
          this.toastr.success(res.message, 'Success');
        } else {
          this.toastr.success(res.message, 'Success');
        }
        document.getElementById('btnclose')?.click();
        this.clear();
        this.GetUers(this.userlistId);
      },
      error: (err: any) => {
        console.log(err);
      },
    });
  }

  EditUers(id: any) {
    debugger
    this.service.EditUersList(id).subscribe({
      next: (res: any) => {
        debugger
        this.userId = res.UserId;
        this.userlistId = res.ClientId;
        this.model.name = res.UserName;
        this.model.email = res.UserEmail;
        this.model.status = res.Status;
        this.model.password = res.Password;
        this.model.IsAdmin = Number(res.Admin);
        this.selectedFile = res.ProfileImage;
      },
      error: (err: any) => {
        console.log(err);
      },
    });
    this.clear();
  }

  clear() {
    this.model.name = '';
    this.model.email = '';
    this.model.password = '';
    this.model.status = false;
    this.model.IsAdmin = "";
    this.userId = 0;
    this.selectedFile = null;
    this.logoPreview = ''
  }
}

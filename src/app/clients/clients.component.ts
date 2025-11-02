import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { GetServiceService } from '../../_services/getService.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.css'
})
export class ClientsComponent {

  @ViewChild('input') fileInput!: ElementRef;


  Clients: any = [];
  model: any = [];
  client_id: any = '';
  selectedFile: any
  formData: any
  backgroundFile: any;
  logoPreview: any;
  backgroundPreview: any;

  constructor(private service: GetServiceService, private toastr: ToastrService,
    private router: Router
  ) { }



  ngOnInit() {
    this.GetClientList();
    this.client_id = '';
    this.model.status = false;
    localStorage.removeItem('id')
  }

  GetClientList() {
    this.service.GetClients().subscribe({
      next: (res: any) => {
        this.Clients = res
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

  redirectToUser(id: string | null) {
    if (id) {
      localStorage.setItem('id', id)
      this.router.navigate(['/add-user']);
    }
  }


  //*********** Client image upload ***********//


  // onFileSelected(event: any, type: string) {
  //   debugger
  //   if (event.target.files.length > 0) {
  //     if (type === 'logo') {
  //       this.selectedFile = event.target.files[0];
  //     } else if (type === 'background') {
  //       this.backgroundFile = event.target.files[0];
  //     }
  //   }
  // }

  onFileSelected(event: any, type: string) {
    debugger
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      const reader = new FileReader();

      reader.onload = (e: any) => {
        if (type === 'logo') {
          this.selectedFile = file;
          this.logoPreview = e.target.result;
        } else if (type === 'background') {
          this.backgroundFile = file;
          this.backgroundPreview = e.target.result;
        }
      };

      reader.readAsDataURL(file);
    }
  }


  AddUpdateClients() {
    debugger
    if (this.selectedFile == null || this.selectedFile == undefined || !this.selectedFile) {
      this.toastr.warning('Please upload a profile image', 'Warning');
      return;
    }

    if (this.model.name == null || this.model.name == undefined || this.model.name.trim() == '') {
      this.toastr.warning('Please enter name', 'Warning');
      return
    }

    if (this.model.Title == null || this.model.Title == undefined || this.model.Title.trim() == '') {
      this.toastr.warning('Please enter Title', 'Warning');
      return
    }

    if (this.model.promptHeader == null || this.model.promptHeader == undefined || this.model.promptHeader.trim() == '') {
      this.toastr.warning('Please enter prompt Header', 'Warning');
      return
    }
    var obj: any = {}
    debugger
    obj.ClientName = this.model.name;
    obj.ClientId = this.client_id;
    obj.Status = this.model.status;
    obj.Title = this.model.Title;
    obj.PromptHeader = this.model.promptHeader;
    obj.Logo = this.selectedFile;
    obj.BackgroundImage = this.backgroundFile;

    this.service.AddUpdateClients(obj).subscribe({
      next: (res: any) => {
        debugger
        document.getElementById('btnclose')?.click()
        this.toastr.success(obj.ClientId ? 'Client Updated successfully' : res.message, 'Success');
        this.clear()
        this.GetClientList()
      },
      error: (err: any) => {
        console.log(err)
      }
    })
  }


  EditClients(id: any) {
    debugger
    this.service.EditClients(id).subscribe({
      next: (res: any) => {
        this.client_id = res.client_id;
        this.model.name = res.ClientName;
        this.model.status = res.Status;
        this.model.promptHeader = res.PromptHeader;
        this.model.Title = res.Title;
        this.selectedFile = res.Logo;
        this.backgroundFile = res.BackgroundImage;
      },
      error: (err: any) => {
        console.log(err)
      }
    })
    this.clear()
  }

  clear() {
    debugger
    this.model.name = '';
    this.client_id = '';
    this.model.status = false;
    this.model.profile = '';
    this.model.Title = '';
    this.model.promptHeader = '';
    this.selectedFile = null;
    this.backgroundFile = null
    this.logoPreview = '';
    this.backgroundPreview = ''
    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }
}
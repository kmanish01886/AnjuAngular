import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild,
} from '@angular/core';
import { GetServiceService } from '../../_services/getService.service';
import { HttpEventType } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
declare var $: any;
import { IDropdownSettings } from 'ng-multiselect-dropdown';


@Component({
  selector: 'app-knowledge-base',
  templateUrl: './knowledge-base.component.html',
  styleUrl: './knowledge-base.component.css',
})
export class KnowledgeBaseComponent implements OnInit {
  @ViewChild('fileUploadModal') fileUploadModal: any;
  selectedOption: string = 'option1';
  knowledgeBaseData: any;
  selectedUser: string = '';
  token: any;
  uploadedFilePath: string = '';
  sanitizedFilePath: SafeResourceUrl | null = null;
  knowledgeCount: any;
  knowledgeName: any;
  clientID: any;
  dropdownList: any = [];
  selectedItems: any = [];
  dropdownSettings: IDropdownSettings = {};
  userlist: any;
  selectedUsers: any[] = [];



  constructor(private _services: GetServiceService, private toastr: ToastrService, private sanitizer: DomSanitizer) { }
  ngOnInit(): void {
    const knowledgeID: any = localStorage.getItem('user');
    const parsedknowledgeID: any = JSON.parse(knowledgeID);
    this.clientID = parsedknowledgeID.ClientId;
    
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'UserId',
      textField: 'UserName',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: false
    };
    const ClintId: any = localStorage.getItem('user');
    const parsedId = JSON.parse(ClintId)
    this.token = parsedId.ClientId
    // console.log(this.token)

    this.GetUsers(this.token);
    this.fetchKnowledgeBase();
    $(document).ready(function () {
      $('.modal').modal({ backdrop: 'static', keyboard: false });
    });

    this.setIframeHeight();
  }

  fetchKnowledgeBase(): void {
    debugger;
    this._services.getClientKnowledgeBase().subscribe({
      next: (data: any) => {
        this.knowledgeBaseData = data.KnowledgeName;
        this.knowledgeCount = data.KnowledgeCount;
        this.knowledgeName = data.KnowledgeName;
        console.log('API Response:', this.knowledgeBaseData);
      },
      error: (error) => {
        console.error('API Error:', error);
      },
    });
  }

  selectedFile!: File | null;
  uploadProgress: number | null = null;
  uploadMessage: string = '';

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file.type !== 'application/pdf') {
        this.toastr.error('Only PDF files are allowed!', 'Error');
        this.uploadMessage = '';
        this.selectedFile = null;
      } else {
        this.uploadMessage = '';
        this.selectedFile = file;
      }
    }
  }

  onUpload() {
    if (!this.selectedFile) return;

    this.uploadProgress = 0;
    this.uploadMessage = '';

    this._services.uploadFile(this.selectedFile).subscribe({
      next: (event) => {
        if (event.type === HttpEventType.UploadProgress) {
          this.uploadProgress = Math.round(
            (100 * event.loaded) / (event.total ?? 1)
          );
        } else if (event.type === HttpEventType.Response) {
          this.toastr.success('File uploaded successfully!', 'Success');
          this.uploadedFilePath = event.body?.file_path;
          this.clear();
          this.fetchKnowledgeBase();
          this.hideUploadPopup();
          this.uploadProgress = null;
        }
      },
      error: (err) => {
        this.toastr.error('File upload failed!', 'Error');
        console.error(err);
        this.uploadProgress = null;
      },
    });
  }

  openPdf(filePath: string) {
    if (filePath) {
      this.uploadedFilePath = filePath;
      this.sanitizedFilePath =
        this.sanitizer.bypassSecurityTrustResourceUrl(filePath);

      const modalElement = document.getElementById('pdfGmailModal');
      if (modalElement) {
        (modalElement as any).classList.add('show');
        (modalElement as any).style.display = 'block';
        document.body.classList.add('modal-open');
      }
    } else {
      console.error('No file path provided!');
    }
  }

  closeModal() {
    const modalElement = document.getElementById('pdfGmailModal');
    if (modalElement) {
      (modalElement as any).classList.remove('show');
      (modalElement as any).style.display = 'none';
      document.body.classList.remove('modal-open');
    }
  }

  hideUploadPopup(): void {
    this.fileUploadModal.nativeElement.classList.remove('show');
    this.fileUploadModal.nativeElement.style.display = 'none';
    document.body.classList.remove('modal-open');
    document.querySelector('.modal-backdrop')?.remove();
  }

  clear() {
    this.selectedFile = null;
    this.uploadMessage = '';
    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }


  }

  GetUsers(token: any) {
    debugger
    this._services.getUsersByClientId(token).subscribe({
      next: (response: any) => {
        if (response.Users) {
          this.userlist = response.Users; // Assign API response to userlist
        }
      },
      error: (err: any) => {
        console.log(err);
      },
    });
  }

  iframeHeight: string = '100vh';

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.setIframeHeight();
  }

  setIframeHeight() {
    this.iframeHeight = `${window.innerHeight}px`;
  }

  deleteKnowledgeBase(id: string, fileName: string): void {
    debugger;
    if (!confirm('Are you sure you want to delete this file?')) {
      return;
    }

    this._services.deleteClientKnowledgeBase(id, fileName).subscribe({
      next: () => {
        debugger;
        this.toastr.success('File deleted successfully!', 'Success');
        this.fetchKnowledgeBase();
      },
      error: (error) => {
        this.toastr.error('File deletion failed!', 'Error');
        console.error('Delete API Error:', error);
      },
    });
  }
}

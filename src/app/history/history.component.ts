import { Component } from '@angular/core';
import { GetServiceService } from '../../_services/getService.service';
import { CommunicationServiceService } from '../../_services/CommunicationService.service';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrl: './history.component.css'
})
export class HistoryComponent {
  moreContent: boolean = false;
  rotate_180: boolean = false;
  websites: any[] = [];
  conversations: any[] = [];
  selectedWebsiteId: string | null = null;
  selectedDomain: string | null = null;
  route: any;
  isMobile = true;
  


  constructor(private _services: GetServiceService, private getcommunicate:CommunicationServiceService,private router: Router,private cdr: ChangeDetectorRef) {}

  showMore() {
    this.moreContent = !this.moreContent;
    this.rotate_180 = !this.rotate_180;
  }

  ngOnInit(): void {
  this.Getdata();
  this.clearDomain();

  this._services.historyRefresh$.subscribe(() => {
    console.log('History Component: Refresh triggered');
    this.Getdata();
  });
  }

  clearDomain() {
    this._services.newChat$.subscribe(() => {
      this.selectedWebsiteId = null;
      this.selectedDomain = null;
      this.selectedWebsiteId = '';
      console.log('Domain and selected website reset on new chat');
    });
  }
  
  Getdata() {
    this._services.getAllScrapedWebsites().subscribe((data) => {
      console.log('API Response:', data); // Log the API response
      this.websites = data;
      this.cdr.detectChanges();
    }, (error) => {
      console.error('Error fetching data:', error);
    });
  }
  
  selectWebsite(id: string) {
    console.log('Selected Website ID:', id);
    this.getcommunicate.updateConversationId(id);
    this._services.setConversationId(id);
    this.selectedWebsiteId = id;
    this._services.toggleMenu(false, this.isMobile, false);
    this.router.navigate(['/Home']);
  }  



}

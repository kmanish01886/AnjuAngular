import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GetServiceService } from '../../_services/getService.service';
import { CommunicationServiceService } from '../../_services/CommunicationService.service';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;
  currentConversationId: string | null = null;
  conversations: any[] = [];
  aiResponse: string = '';
  lanceDBTime: string = '';
  llMTime: string = '';
  overAllResponseTime: string = '';
  isLoading: boolean = false;
  showTitle: boolean = true;
  textArea: boolean = false;
  clientDetails: any
  ClientId: any;
  userProfile: string = '';


  constructor(private _services: GetServiceService, private getcommunicate: CommunicationServiceService, private cdr: ChangeDetectorRef, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.getUserProfile();
    this.ConversationsClear();
    this.getcommunicate.currentConversationId.subscribe(id => {
      console.log('Received ConversationId in Home Component:', id);
      if (id) {
        this.getConversationsById(id);
      }
    });

    this._services.currentConversationId.subscribe((id) => {
      this.currentConversationId = id;
    });
    const userString:any = localStorage.getItem('user');
    const user = JSON.parse(userString)
    this.ClientId = user.ClientId ;
    this.GetClientInfo(this.ClientId)
    // console.log(this.ClientId)
  }

  GetClientInfo(ClientId:any) {
    
    this._services.GetClientsDetails(ClientId).subscribe({
      next: (response: any) => {
        
        this.clientDetails = response
      },
      error: () => {

      }
    })
  }


  getUserProfile() {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      this.userProfile = parsedUser.ProfileImage;
    }
  }

  ConversationsClear() {
    this._services.newChat$.subscribe(() => {
      this.conversations = [];
      this.showTitle = true;
      this.textArea = false;
      console.log('Conversations cleared for new chat');
    });
  }


  getConversationsById(conversationId: string) {
    this._services.getConversationsById(conversationId).subscribe(
      data => {
        console.log('API Response:', data);
        this.conversations = data;
        this.showTitle = false;
        this.textArea = true;
        this._services.triggerHistoryRefresh();
        this.cdr.detectChanges();
        this.scrollToBottom();

      },
      error => {
        console.error('Error fetching conversations:', error);
      }
    );
  }


  onUserQuery(query: string): void {
    this.textArea = true;
    this.showTitle = false;

    this.conversations.push({
      By: 'User',
      Conversation: query,
      createdOn: new Date().toISOString(),
    });

    this.cdr.detectChanges();

    if (!this.currentConversationId || this.currentConversationId.trim() === '') {
      console.log('Starting a new conversation...');
      this.isLoading = true;

      this._services.getAIResponse('', query).subscribe(
        (response) => {
          console.log(response);
          this.currentConversationId = response.ConversationId;
          this._services.setConversationId(this.currentConversationId);
          this.conversations.push({
            By: 'AI',
            Conversation: response.AIResponse,
            createdOn: new Date().toISOString(),
          });

          this.isLoading = false;
          this._services.triggerHistoryRefresh();

          setTimeout(() => {
            this.scrollToBottom();
          }, 500);
          console.log('New conversation started:', this.currentConversationId);
        },
        (error) => {
          console.error('Error starting new conversation:', error);
          this.isLoading = false;
        }
      );
    } else {
      if (query.trim()) {
        this.isLoading = true;
        this._services.getAIResponse(this.currentConversationId, query).subscribe(
          (response) => {
            console.log(response.AIResponse);
            this.conversations.push({
              By: 'AI',
              Conversation: response.AIResponse,
              createdOn: new Date().toISOString(),
            });
            this._services.triggerHistoryRefresh();
            setTimeout(() => {
              this.scrollToBottom();
            }, 500);
            console.log('Conversation Updated:', this.conversations);
          },
          (error) => {
            console.error('Error fetching AI response:', error);
          },
          () => {
            this.isLoading = false;
          }
        );
      }
    }
  }



  scrollToBottom(): void {
    const element = this.scrollContainer.nativeElement;
    element.scrollTo({ top: element.scrollHeight, behavior: 'smooth' });
  }


  replaceHtmlCharacters(input: string): string {
    return input
      .replace(/\n/g, "<br>") // Line Breaks
      .replace(/###[ ]?(.*?)(?=\n|$)/g, "<h3>$1</h3>") // H3 Heading
      .replace(/##[ ]?(.*?)(?=\n|$)/g, "<h2>$1</h2>") // H2 Heading
      .replace(/#[ ]?(.*?)(?=\n|$)/g, "<h1>$1</h1>") // H1 Heading
      .replace(/\\\*(.*?)\*/g, "<b>$1</b>") // Bold
      .replace(/\*(.*?)\*/g, "<i>$1</i>") // Italic
      .replace(/__(.*?)__/g, "<u>$1</u>") // Underline
      .replace(/--(.*?)--/g, "<s>$1</s>") // Strikethrough
      .replace(/`([^`]+)`/g, "<code>$1</code>") // Inline Code
      .replace(/~~~([\s\S]+?)~~~/g, "<pre><code>$1</code></pre>") // Code Block
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g, '<a href="$2">$1</a>') // Links
      .replace(/!\[([^\]]*)\]\((https?:\/\/[^\)]+)\)/g, '<img src="$2" alt="$1">') // Images
      .replace(/^> (.*?)(?=\n|$)/gm, "<blockquote>$1</blockquote>") // Blockquotes
      .replace(/^- (.*?)(?=\n|$)/gm, "<ul><li>$1</li></ul>") // Unordered List
      .replace(/^\d+\. (.*?)(?=\n|$)/gm, "<ol><li>$1</li></ol>") // Ordered List
      .replace(/<\/ul>\s*<ul>/g, "") // Merge adjacent <ul> tags
      .replace(/<\/ol>\s*<ol>/g, ""); // Merge adjacent <ol> tags
  }


}

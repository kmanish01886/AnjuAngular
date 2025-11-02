import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environment.prod';
import { BehaviorSubject, Subject } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GetServiceService {

  private baseUrl = environment.baseUrl;
  conversationId$: any;
  token: any

  constructor(private http: HttpClient) {
    this.token = localStorage.getItem('user');
  }


  private conversationIdSource = new BehaviorSubject<string | null>(null);
  currentConversationId = this.conversationIdSource.asObservable();

  // new chat code start
  private newChatSubject = new BehaviorSubject<boolean>(false);
  private selectedDomainSubject = new BehaviorSubject<string | null>(null);
  newChat$ = this.newChatSubject.asObservable();
  selectedDomain$ = this.selectedDomainSubject.asObservable();

  startNewChat() {
    this.newChatSubject.next(true);
    this.setConversationId('');
  }

  setSelectedDomain(domain: string) {
    this.selectedDomainSubject.next(domain);
  }


  // new chat code end

  // page reload code start
  historyRefresh$ = new Subject<void>();
  triggerHistoryRefresh() {
    this.historyRefresh$.next();
    console.log('History refresh triggered');
  }

  setConversationId(id: string | null): void {
    this.conversationIdSource.next(id);
  }
  // page reload code end

  // menus toggle code start
  private menuState = new BehaviorSubject<boolean>(true);
  menuState$ = this.menuState.asObservable();

  private collapseMenuTextState = new BehaviorSubject<boolean>(true);
  collapseMenuTextState$ = this.collapseMenuTextState.asObservable();

  toggleMenu(classApplied: boolean, isMobile: boolean, CollapsMenutext: boolean) {
    this.menuState.next(!classApplied);
    if (!isMobile) this.collapseMenuTextState.next(!CollapsMenutext);
  }

  // menus toggle code end
  getAllScrapedWebsites(): Observable<any[]> {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user?.UserId || 0;
    const apiUrl = `${this.baseUrl}/GetAllConversations?UserId=${userId}`;
    console.log('API URL:', apiUrl);
    return this.http.get<any[]>(apiUrl);
  }

  getConversationsById(conversationId: string): Observable<any[]> {
    console.log('Fetching conversations for ID:', conversationId);
    return this.http.get<any[]>(`${this.baseUrl}/GetAllConversationHistory?ConversationId=${conversationId}`);
  }

  getAIResponse(conversationId: string, query: string): Observable<any> {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user?.UserId || 0;
    const clientId = user?.ClientId || 0;
    return this.http.get<any[]>(`${this.baseUrl}/conversation?ClientId=${clientId}&UserId=${userId}&ConversationId=${conversationId}&query=${encodeURIComponent(query)}`);
  }


  login(userEmail: string, password: string): Observable<any> {
    const url = `${this.baseUrl}/Login?UserEmail=${userEmail}&Password=${password}`;
    return this.http.get(url);
  }


  getClientKnowledgeBase(): Observable<any> {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const clientId = user?.ClientId || 0;
    const url = `${this.baseUrl}/getClientKnowledgeBase?ClientId=${clientId}`;
    console.log('API URL:', url);
    return this.http.get(url);
  }

  uploadFile(file: File): Observable<any> {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const clientId = user?.ClientId || 0;
    const formData = new FormData();
    formData.append('file', file, file.name);
    return this.http.post(`${this.baseUrl}/UploadClientKnowledgeBase?ClientId=${clientId}`, formData, {
      headers: new HttpHeaders({ 'Accept': 'application/json' }),
      reportProgress: true,
      observe: 'events'
    });
  }
  //-----------------Clients-------------------
  GetClients() {
    return this.http.get(`${this.baseUrl}/getclients`);
  }

  AddUpdateClients(obj: any) {
    debugger
    const formData = new FormData();
    formData.append('Logo', obj.Logo);
    formData.append('BackgroundImage', obj.BackgroundImage);

    const url = `${this.baseUrl}/InsertUpdateClient?ClientName=${obj.ClientName}&Title=${obj.Title}&ClientId=${obj.ClientId}&Status=${obj.Status}&PromptHeader=${obj.PromptHeader}`
    return this.http.post(url, formData)
  }

  EditClients(id: any) {
    debugger
    return this.http.get(`${this.baseUrl}/getclientdetails/${id}`)
  }

  GetClientsDetails(clientId: any) {
    debugger
    return this.http.get(`${this.baseUrl}/getclientdetails/${clientId}`)
  }

  //-----------------Users-------------------
  getUsersByClientId(clientId: any) {
    return this.http.get(`${this.baseUrl}/getUsersDetailList/${clientId}`)
  }

  getUserProfileImage(userId: any) {
    return this.http.get(`${this.baseUrl}/getUserProfileImage/${userId}`)
  }

  EditUersList(id: any) {
    return this.http.get(`${this.baseUrl}/getUserByUserId/${id}`)
  }

  AddUpdateUsers(obj: any) {
    debugger
    return this.http.post(`${this.baseUrl}/InsertUpdateUser?UserId=${obj.UserId}&UserName=${obj.UserName}&UserEmail=${obj.UserEmail}&Password=${obj.Password}&ClientId=${obj.ClientId}&Status=${obj.Status}&Admin=${obj.Admin}`, obj)
  }

  deleteClientKnowledgeBase(clientId: string, fileName: string): Observable<any> {
    debugger;
    const baseUrl = `${this.baseUrl}/DeleteClientKnowledgeBase?ClientId=${clientId}&FileName=${fileName}`;
    return this.http.delete(baseUrl);
  }

}
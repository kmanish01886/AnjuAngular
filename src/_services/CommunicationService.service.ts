import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommunicationServiceService {

constructor() { }

private conversationIdSource = new BehaviorSubject<string | null>(null);
currentConversationId = this.conversationIdSource.asObservable();

updateConversationId(conversationId: string) {
  console.log('Updating ConversationId:', conversationId);
  this.conversationIdSource.next(conversationId);
}

}

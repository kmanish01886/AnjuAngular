import { Component, EventEmitter, Output,OnInit } from '@angular/core';
import { GetServiceService } from '../../_services/getService.service';


@Component({
  selector: 'app-textarea',
  templateUrl: './textarea.component.html',
  styleUrl: './textarea.component.css',
})
export class TextareaComponent implements OnInit {
  
  aiResponse: string = '';

  ngOnInit(): void {}
 

  constructor(private _services: GetServiceService) {}

  // onUserQuery(query: string): void {
  //   const conversationId = "6788e5289283751fa53ff154";
  //   if (query.trim()) {
  //     this._services.getAIResponse(conversationId, query).subscribe(
  //       (response) => {
  //         this.aiResponse = response.AIResponse;
  //         console.log('API Response:', response);
  //       },
  //       (error) => {
  //         console.error('Error fetching AI response:', error);
  //       }
  //     );
  //   }
  // }


  @Output() userQuery = new EventEmitter<string>();  // EventEmitter to send query to parent component
  query: string = '';  // Store user input

  onSubmit(): void {
    if (this.query.trim()) {
      this.userQuery.emit(this.query);  // Emit the user query to the parent
      this.query = '';  // Clear the input after submission
    }
  }

  
}

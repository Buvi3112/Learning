import { Component, EventEmitter, input, Input, output, Output } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  imports: [],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css',
})
export class ConfirmDialogComponent {
  @Input() title?:string;
  message = input.required<string>();
  @Output() confirm = new EventEmitter<boolean>();
  cancel = output<boolean>();

  onDelete(){
    this.confirm.emit(true);
  }

  onCancel(){
    this.cancel.emit(true);
  }

}

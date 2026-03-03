import { Component, Input, Output, EventEmitter  } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
})
export class ChildComponent {
  @Input() name!: string;
  childValue = 5;
  @Input() value!: string;

  @Output() valueChange = new EventEmitter<string>();

onInput(event: any) {
  this.valueChange.emit(event.target.value);
}
}

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';  // <-- ADD THIS
import { MatCardModule } from '@angular/material/card';
import { NgFor, NgIf } from '@angular/common';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-filter-component',
  standalone: true,
  imports: [FormsModule, MatCardModule, NgFor, NgIf, CommonModule],
  templateUrl: './filter-component.component.html',
  styleUrls: ['./filter-component.component.css']
})
export class FilterComponent {
  @Input() sortBy: string = '';
  @Input() selectedType: string = '';
  @Input() types: Set<string> = new Set();

  @Input() title: string = 'Filters';

  @Output() onSortChange = new EventEmitter<string>();
  @Output() onTypeChange = new EventEmitter<string>();

  emitSelectedType(value: string): void {
    this.onTypeChange.emit(value);
  }
}

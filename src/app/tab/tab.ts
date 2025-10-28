import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tab',
  imports: [FormsModule,FormsModule,CommonModule],
  templateUrl: './tab.html',
  styleUrls: ['./tab.css']
})
export class Tab {
   @Input() title!:string;
   active=false;
}
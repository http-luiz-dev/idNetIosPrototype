import { Component, OnInit } from '@angular/core';
import { LucideAngularModule, FileIcon, ArrowRight } from 'lucide-angular';

@Component({
  selector: 'app-pin',
  templateUrl: './pin.component.html',
  styleUrls: ['./pin.component.css'],
  standalone: true,
  imports: [LucideAngularModule ]
})
export class PinComponent implements OnInit {

  readonly FileIcon = ArrowRight;
  pin:string = '';
  constructor() { }

  ngOnInit() {
  }

}

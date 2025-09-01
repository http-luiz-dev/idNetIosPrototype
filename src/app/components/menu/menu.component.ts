import { Component, OnInit } from '@angular/core';
import { CircleUserRound, LucideAngularModule, Search, Fingerprint, CircleUserIcon, List, QrCode, LogOut, ScanFace } from 'lucide-angular';
import { FooterComponent } from '../footer/footer.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
  standalone:true,
  imports: [LucideAngularModule, FooterComponent, RouterLink]
})
export class MenuComponent implements OnInit {

  readonly icons = {
    circleUserRound: CircleUserRound,
    search: Search,
    figerPrint: Fingerprint,
    circleUser: ScanFace,
    list:List,
    qrCode:QrCode,
    logout:LogOut
  }
  constructor() { }

  ngOnInit() {
  }

}

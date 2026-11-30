import { ViewportScroller } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
  constructor (private router:Router,private viewportScroller: ViewportScroller) {}



    scrollToSection(id: string): void {

    if (this.router.url.startsWith('/presentacion')) {

      this.viewportScroller.scrollToAnchor(id);

    } else {

      this.router.navigate(['/presentacion']).then(() => {

        setTimeout(() => {
          this.viewportScroller.scrollToAnchor(id);
        }, 200);

      });

    }

  }
 
}




  


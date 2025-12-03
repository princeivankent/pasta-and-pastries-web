import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss'
})
export class LogoComponent {
  @Input() variant: 'full' | 'icon' | 'horizontal' = 'horizontal';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() showTagline: boolean = true;
}

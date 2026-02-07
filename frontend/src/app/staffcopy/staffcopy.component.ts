import { Component, HostListener } from '@angular/core';
import { AuthService } from '../core/service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-staff-copy',
  templateUrl: './staffcopy.component.html',
  styleUrls: ['./staffcopy.component.scss']
})

export class StaffCopyComponent {
  
  sidebarVisible = true; // 사이드바 표시 여부
  isMobile: boolean = window.innerWidth <= 768; // isMobile 선언 및 초기화
  sidebarWidth = '225px'; // 기본 사이드바 너비
  menus = [
    {
      name: 'Web',
      link: '/web'
    },
    {
      name: 'App',
      link: '/app'
    },
    {
      name: 'Etc',
      link: '/etc'
    },
    // {
    //   name: "User management",
    //   link: 'user-management'
    // }
  ];  

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.isMobile = window.innerWidth <= 768;
    this.sidebarVisible = !this.isMobile; // 모바일에선 기본 닫힘
    this.updateSidebarWidth();
  }

  toggleSidebar() {
    this.sidebarVisible = !this.sidebarVisible;
  }

  updateSidebarWidth() {
    if (window.innerWidth <= 768) {
      this.sidebarWidth = '100%'; // 모바일: 전체 너비
    } else if (window.innerWidth <= 1024) {
      this.sidebarWidth = '200px'; // 태블릿: 중간
    } else {
      this.sidebarWidth = '300px'; // 데스크톱: 넓게
    }
  }

  

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}


  logout() {
    this.authService.removeToken();
    this.authService.removeCurrentUsername();
    this.router.navigate(['/login']);
  }
}

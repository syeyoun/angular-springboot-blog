import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StaffCopyComponent } from './staffcopy.component';
import { PrimengModule } from '../primeng.module';
import { RouterModule, Routes } from '@angular/router';
import { FeedComponent } from './component/feed/feed.component';
// import { UserManagementComponent } from './component/user-management/user-management.component';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { PostDetailsComponent } from '../shared/component/post-details/post-details.component';

const routes: Routes = [
  {
    path: '',
    component: FeedComponent
  },
  { path: ':tags', component: FeedComponent },
  // {
  //   path: 'user-management',
  //   component: UserManagementComponent
  // },
  {
    path: 'posts',
    children: [
      {
        path: ':postId',
        component: PostDetailsComponent
      }
    ]
  },
  {
    path: 'web/:category',
    children: [
      {
        path: ':postId',
        component: PostDetailsComponent
      }
    ]
  }
  
];

@NgModule({
  declarations: [
    StaffCopyComponent,
    FeedComponent,
    // UserManagementComponent,
  ],
  imports: [
    SharedModule,
    CommonModule,
    PrimengModule,
    FormsModule,
    RouterModule.forChild(routes)
  ]
})
export class StaffCopyModule { }

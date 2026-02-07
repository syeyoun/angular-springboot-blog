// import { Component } from '@angular/core';
// import { ConfirmationService, MessageService } from 'primeng/api';
// import { Post } from 'src/app/core/interface/post';
// import { PostService } from 'src/app/core/service/post.service';
//
// @Component({
//   selector: 'app-feed',
//   templateUrl: './feed.component.html',
//   styleUrls: ['./feed.component.scss'],
//   providers: [MessageService, ConfirmationService]
// })
//
// export class FeedComponent {
//   posts: Post[] = [];
//   isVisible: boolean = false; // if the dialog is open
//   isEdit: boolean = false; // id the dialog is Edit or New
//   post: Post = {};
//
//   constructor(
//     private postService: PostService,
//     private messageService: MessageService,
//     private confirmationService: ConfirmationService,
//   ) { }
//
//   ngOnInit() {
//     this.getPosts();
//   }
//
//   getPosts() {
//     this.postService.getPosts().subscribe({
//       next: (posts) => {
//         console.error('CUH getPosts() 성공', posts);
//
//         this.posts = posts;
//       },
//       error: (error) => {
//         console.error('❌ getPosts() 실패:', error);
//
//         console.log(error);
//       }
//     })
//   }
//
//   openDialogNew() {
//     this.isEdit = false;
//     this.isVisible = true;
//     this.post = {};
//   }
//
//   openDialogEdit(post: any) {
//     this.isEdit = true;
//     this.isVisible = true;
//     this.post = {...post};
//   }
//
//   save() {
//     if(this.post.id) {
//       // Update
//       this.postService.update(this.post.id, this.post).subscribe({
//         next: (id) => {
//           this.isVisible = false; //close dialog
//           // find index of existing post
//           const index = this.posts.findIndex(post => post.id === this.post.id);
//           // update
//           if(index != -1) {
//             this.posts[index] = this.post;
//           }
//           this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Post is updated' });
//         },
//         error: (error) => {
//           console.log(error);
//         }
//       })
//     }
//     else {
//       // New
//       this.postService.create(this.post).subscribe({
//         next: (id) => {
//           this.post.id = id;
//           this.isVisible = false; //close dialog
//           this.posts.unshift({
//             ...this.post,
//             id: id,
//             createdDate: new Date().toJSON()
//           }); // add to table
//           this.posts = [...this.posts];
//           this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Post is added' });
//         },
//         error: (error) => {
//           console.log(error);
//         }
//       })
//     }
//   }
//
//   delete(event: Event) {
//     this.confirmationService.confirm({
//       target: event.target as EventTarget,
//       message: 'Do you want to delete this post?',
//       header: 'Delete Confirmation',
//       icon: 'pi pi-info-circle',
//       acceptButtonStyleClass:"p-button-danger p-button-text",
//       rejectButtonStyleClass:"p-button-text p-button-text",
//       acceptIcon:"none",
//       rejectIcon:"none",
//
//       accept: () => {
//         if(!this.post.id) return;
//
//         this.postService.deletePost(this.post.id).subscribe({
//           next: () => {
//             this.posts = this.posts.filter(post => post.id !== this.post.id);
//             this.isVisible = false;
//             this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Post deleted' });
//           },
//           error: (error) => {
//             console.log(error);
//           }
//         })
//       },
//       reject: () => {
//           // this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected' });
//       }
//     });
//   }
//
// }
// import { Component } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Post } from 'src/app/core/interface/post';
import { PostService } from 'src/app/core/service/post.service';
import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
// import { ApiService } from './api.service';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.scss'],
  providers: [MessageService, ConfirmationService]
})

export class FeedComponent implements OnInit{
  // posts: any[] = []; // 빈 배열로 초기화
  // // posts!: Post[];
  // isVisible: boolean = false; // if the dialog is open
  // isEdit: boolean = false; // if the dialog is Edit or New
  // post: any = {}; // 개별 포스트를 위한 속성 추가
  //
  // // post!: Post
  //
  // constructor(
  //   private postService: PostService,
  //   private messageService: MessageService,
  //   private confirmationService: ConfirmationService,
  // ) { }
  //
  // ngOnInit() {
  //   this.getPosts();
  //   this.posts = this.posts || [];
  //   console.log('Post:', this.post);
  //   // this.post.tags = ['tag1', 'tag2'];  // 초기 태그 배열 값 설정
  // }

  posts: any[] = []; // 빈 배열로 초기화
  isVisible: boolean = false; // 다이얼로그 열림 여부
  isEdit: boolean = false; // 다이얼로그가 Edit인지 New인지
  post: Post = {} as Post; // 개별 포스트를 위한 객체 초기화, 타입 명시

  isLoading: boolean = true;  // 데이터를 로드 중인지 여부를 나타내는 변수

  layout: 'grid' | 'list' = 'grid';

  constructor(
    private postService: PostService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    // private apiService: ApiService
  ) { }

  ngOnInit() {
    this.getPosts();  // 포스트 데이터 가져오기
    console.log('Post:', this.post);  // post 객체를 출력, 초기값을 잘 확인해봐
    // this.fetchPosts();
  }

// fetchPosts() {
//   this.apiService.getPosts().subscribe(
//     (data) => {
//       this.posts = data;  // 받아온 데이터 할당
//       console.log('Posts:', this.posts);  // 전체 posts 배열을 확인
//       this.posts.forEach((post, index) => {
//         console.log(`Post ${index}:`, post);  // 각 post 객체 확인
//         console.log(`Post ${index} title:`, post?.title);  // title 값 확인
//       });
//     },
//     (error) => {
//       console.error('Error fetching posts:', error);
//     }
//   );
// }

  getPosts() {
    this.postService.getPosts().subscribe({
      next: (posts) => {
        console.log('CUH getPosts() 성공', posts);  // 성공 시 로그 출력
        this.isLoading = false;  // 데이터 로드 완료
        this.posts = posts;

        // 데이터 로드 후 추가 로그 출력
        console.log('Posts data:', this.posts);
      },
      error: (error) => {
        console.error('❌ getPosts() 실패:', error);  // 실패 시 로그 출력
      }
    });
  }

  openDialogNew() {
    this.isEdit = false;
    this.isVisible = true;
    this.post = {};
  }

  openDialogEdit(post: any) {
    this.isEdit = true;
    this.isVisible = true;
    this.post = post;
  }

  save() {
    console.log('Saving Post:', this.post);
    console.log('Posts Array:', this.posts);
    if(this.post.id) {
      // Update
      this.postService.update(this.post.id, this.post).subscribe({
        next: (id) => {
          this.isVisible = false; //close dialog
          // find index of existing post
          const index = this.posts.findIndex(post => post.id === this.post.id);
          // update
          if(index != -1) {
            this.posts[index] = this.post;
          }
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Post is updated' });
        },
        error: (error) => {
          console.log(error);
        }
      })
    }
    else {
      // New
      this.postService.create(this.post).subscribe({
        next: (id) => {
          this.post.id = id;
          this.isVisible = false; //close dialog
          this.posts.push({
            ...this.post,
            id: id,
            createdDate: new Date().toJSON()
          }); // add to table
          this.posts = [...this.posts];
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Post is added' });
        },
        error: (error) => {
          console.log(error);
        }
      })
    }
  }

  delete(event: Event) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: 'Do you want to delete this post?',
      header: 'Delete Confirmation',
      icon: 'pi pi-info-circle',
      acceptButtonStyleClass:"p-button-danger p-button-text",
      rejectButtonStyleClass:"p-button-text p-button-text",
      acceptIcon:"none",
      rejectIcon:"none",

      accept: () => {
        if(!this.post.id) return;

        this.postService.deletePost(this.post.id).subscribe({
          next: () => {
            this.posts = this.posts.filter(post => post.id !== this.post.id);
            this.isVisible = false;
            this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Post deleted' });
          },
          error: (error) => {
            console.log(error);
          }
        })
      },
      reject: () => {
        // this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected' });
      }
    });
  }

}

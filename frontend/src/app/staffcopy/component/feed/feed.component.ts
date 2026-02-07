// // // import { Component } from '@angular/core';
// // // import { ConfirmationService, MessageService } from 'primeng/api';
// // // import { Post } from 'src/app/core/interface/post';
// // // import { PostService } from 'src/app/core/service/post.service';
// // //
// // // @Component({
// // //   selector: 'app-feed',
// // //   templateUrl: './feed.component.html',
// // //   styleUrls: ['./feed.component.scss'],
// // //   providers: [MessageService, ConfirmationService]
// // // })
// // //
// // // export class FeedComponent {
// // //   posts: Post[] = [];
// // //   isVisible: boolean = false; // if the dialog is open
// // //   isEdit: boolean = false; // id the dialog is Edit or New
// // //   post: Post = {
// // //     tags: [] as string[],
// // //     title: [] as string[]
// // //   };
// // //
// // //   constructor(
// // //     private postService: PostService,
// // //     private messageService: MessageService,
// // //     private confirmationService: ConfirmationService,
// // //   ) { }
// // //
// // //   ngOnInit() {
// // //     this.getPosts();
// // //   }
// // //
// // //   getPosts() {
// // //     this.postService.getPosts().subscribe({
// // //       next: (posts) => {
// // //         this.posts = posts;
// // //       },
// // //       error: (error) => {
// // //         console.log(error);
// // //       }
// // //     })
// // //   }
// // //
// // //   openDialogNew() {
// // //     this.isEdit = false;
// // //     this.isVisible = true;
// // //     this.post = {};
// // //   }
// // //
// // //   openDialogEdit(post: any) {
// // //     this.isEdit = true;
// // //     this.isVisible = true;
// // //     this.post = {...post};
// // //   }
// // //
// // //   save() {
// // //     if(this.post.id) {
// // //       // Update
// // //       this.postService.update(this.post.id, this.post).subscribe({
// // //         next: (id) => {
// // //           this.isVisible = false; //close dialog
// // //           // find index of existing post
// // //           const index = this.posts.findIndex(post => post.id === this.post.id);
// // //           // update
// // //           if(index != -1) {
// // //             this.posts[index] = this.post;
// // //           }
// // //           this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Post is updated' });
// // //         },
// // //         error: (error) => {
// // //           console.log(error);
// // //         }
// // //       })
// // //     }
// // //     else {
// // //       // New
// // //       this.postService.create(this.post).subscribe({
// // //         next: (id) => {
// // //           this.post.id = id;
// // //           this.isVisible = false; //close dialog
// // //           this.posts.unshift({
// // //             ...this.post,
// // //             id: id,
// // //             createdDate: new Date().toJSON()
// // //           }); // add to table
// // //           this.posts = [...this.posts];
// // //           this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Post is added' });
// // //         },
// // //         error: (error) => {
// // //           console.log(error);
// // //         }
// // //       })
// // //     }
// // //   }
// // //
// // //   delete(event: Event) {
// // //     this.confirmationService.confirm({
// // //       target: event.target as EventTarget,
// // //       message: 'Do you want to delete this post?',
// // //       header: 'Delete Confirmation',
// // //       icon: 'pi pi-info-circle',
// // //       acceptButtonStyleClass:"p-button-danger p-button-text",
// // //       rejectButtonStyleClass:"p-button-text p-button-text",
// // //       acceptIcon:"none",
// // //       rejectIcon:"none",
// // //
// // //       accept: () => {
// // //         if(!this.post.id) return;
// // //
// // //         this.postService.deletePost(this.post.id).subscribe({
// // //           next: () => {
// // //             this.posts = this.posts.filter(post => post.id !== this.post.id);
// // //             this.isVisible = false;
// // //             this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Post deleted' });
// // //           },
// // //           error: (error) => {
// // //             console.log(error);
// // //           }
// // //         })
// // //       },
// // //       reject: () => {
// // //         // this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected' });
// // //       }
// // //     });
// // //   }
// // //
// // // }
// // import { Component, OnInit } from '@angular/core';
// // import { ConfirmationService, MessageService } from 'primeng/api';
// // import { Post } from 'src/app/core/interface/post';
// // import { PostService } from 'src/app/core/service/post.service';
// // import Quill from 'quill';

// // // import ImageResize from 'quill-image-resize-module';
// // // import ImageResize from 'quill-image-resize-module'; // 타입 정의 없이 import
// // // Quill에 이미지 리사이즈 모듈 등록
// // // Quill.register('modules/imageResize', ImageResize);
// // // import Quill from 'quill';
// // import ImageResize from 'quill-image-resize'; // 변경
// // // Quill.register('modules/imageResize', ImageResize);

// // @Component({
// //   selector: 'app-feed',
// //   templateUrl: './feed.component.html',
// //   styleUrls: ['./feed.component.scss'],
// //   providers: [MessageService, ConfirmationService],
// // })
// // export class FeedComponent implements OnInit {
// //   posts: Post[] = [];
// //   isVisible: boolean = false;
// //   isEdit: boolean = false;
// //   post: Post = {
// //     tags: [],
// //     title: [] // title은 문자열로 변경 (원래 [] as string[]는 오타로 보임)
// //   };

// //   // Quill 에디터 설정
// //   editorConfig = {
// //     toolbar: [
// //       ['bold', 'italic', 'underline'],
// //       [{ list: 'ordered' }, { list: 'bullet' }],
// //       ['link', 'image'],
// //     ],
// //     imageResize: {
// //       displaySize: true, // 크기 조절 시 크기 표시
// //     },
// //   };

// //   constructor(
// //     private postService: PostService,
// //     private messageService: MessageService,
// //     private confirmationService: ConfirmationService
// //   ) {
// //     Quill.register('modules/imageResize', ImageResize);
// //   }

// //   ngOnInit() {
// //     this.getPosts();
// //   }

// //   getPosts() {
// //     this.postService.getPosts().subscribe({
// //       next: (posts) => (this.posts = posts),
// //       error: (error) => console.error('Failed to load posts:', error),
// //     });
// //   }

// //   openDialogNew() {
// //     this.isEdit = false;
// //     this.isVisible = true;
// //     this.post = { title: [], tags: [], content: '' }; // 초기화
// //   }

// //   openDialogEdit(post: Post) {
// //     this.isEdit = true;
// //     this.isVisible = true;
// //     this.post = { ...post }; // 깊은 복사
// //   }

// //   save() {
// //     if (this.isEdit && this.post.id) {
// //       // 수정
// //       this.postService.update(this.post.id, this.post).subscribe({
// //         next: () => {
// //           const index = this.posts.findIndex((p) => p.id === this.post.id);
// //           if (index !== -1) {
// //             this.posts[index] = { ...this.post };
// //             this.posts = [...this.posts]; // 배열 갱신
// //           }
// //           this.isVisible = false;
// //           this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Post updated' });
// //         },
// //         error: (error) => console.error('Update failed:', error),
// //       });
// //     } else {
// //       // 생성
// //       this.postService.create(this.post).subscribe({
// //         next: (id) => {
// //           this.post.id = id;
// //           this.posts.unshift({
// //             ...this.post,
// //             id,
// //             createdDate: new Date().toJSON(),
// //           });
// //           this.posts = [...this.posts]; // 배열 갱신
// //           this.isVisible = false;
// //           this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Post added' });
// //         },
// //         error: (error) => console.error('Create failed:', error),
// //       });
// //     }
// //   }

// //   delete(event: Event) {
// //     if (!this.post.id) return;

// //     this.confirmationService.confirm({
// //       target: event.target as EventTarget,
// //       message: 'Do you want to delete this post?',
// //       header: 'Delete Confirmation',
// //       icon: 'pi pi-info-circle',
// //       acceptButtonStyleClass: 'p-button-danger p-button-text',
// //       rejectButtonStyleClass: 'p-button-text p-button-text',
// //       acceptIcon: 'none',
// //       rejectIcon: 'none',
// //       accept: () => {
// //         this.postService.deletePost(this.post.id!).subscribe({
// //           next: () => {
// //             this.posts = this.posts.filter((p) => p.id !== this.post.id);
// //             this.isVisible = false;
// //             this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Post deleted' });
// //           },
// //           error: (error) => console.error('Delete failed:', error),
// //         });
// //       },
// //     });
// //   }
// // }

// // import { Component, OnInit } from '@angular/core';
// // import { ConfirmationService, MessageService } from 'primeng/api';
// // import { Post } from 'src/app/core/interface/post';
// // import { PostService } from 'src/app/core/service/post.service';
// // import Quill from 'quill';
// // import ImageResize from 'quill-image-resize';

// // // 커스텀 FloatImageBlot 등록

// // const Embed = Quill.import('blots/block/embed');

// // // class FloatImageBlot extends Embed {
// // //   static create(value: any) {
    
// // //     const container = document.createElement('div');
// // //     container.style.cssText = `
// // //       float: ${value.align || 'left'};
// // //       margin: 0 1em 1em 0;
// // //       display: inline-block;
// // //     `;

// // //     const img = document.createElement('img');
// // //     img.setAttribute('src', value.url);
// // //     img.style.width = value.width || '200px';

// // //     container.appendChild(img);
// // //     return container;
// // //   }

// // //   static value(node: any) {
// // //     const img = node.querySelector('img') || node;
// // //     return {
// // //       url: img.getAttribute('src'),
// // //       align: node.style.float || 'left'
// // //     };
// // //   }
// // // }
// // // const BlockEmbed = Quill.import('blots/block/embed') as typeof Quill.import('blots/embed');
// // const embed = Quill.import('blots/embed');
// // const BlockEmbed = Quill.import('blots/block/embed') as typeof embed;


// // class FloatImageBlot extends Embed {
// //   static blotName = 'floatImage';
// //   static tagName = 'div';

// //   static create(value: any) {
// //     const container = document.createElement('div');
// //     container.style.cssText = `
// //       float: ${value.align || 'left'};
// //       margin: 0 1em 1em 0;
// //       display: inline-block;
// //     `;

// //     const img = document.createElement('img');
// //     img.setAttribute('src', value.url);
// //     img.style.width = value.width || '200px';

// //     container.appendChild(img);
// //     return container;
// //   }

// //   static value(node: any) {
// //     const img = node.querySelector('img') || node;
// //     return {
// //       url: img.getAttribute('src'),
// //       align: node.style.float || 'left'
// //     };
// //   }
// // }



// // FloatImageBlot.blotName = 'floatImage';
// // FloatImageBlot.tagName = 'div';

// // Quill.register('formats/floatImage', FloatImageBlot);
// // Quill.register('modules/imageResize', ImageResize);

// // @Component({
// //   selector: 'app-feed',
// //   templateUrl: './feed.component.html',
// //   styleUrls: ['./feed.component.scss'],
// //   providers: [MessageService, ConfirmationService],
// // })
// // export class FeedComponent implements OnInit {
// //   posts: Post[] = [];
// //   isVisible: boolean = false;
// //   isEdit: boolean = false;
// //   post: Post = {
// //     tags: [],
// //     title: []
// //   };

// //   editorConfig = {
// //     toolbar: [
// //       ['bold', 'italic', 'underline'],
// //       [{ list: 'ordered' }, { list: 'bullet' }],
// //       ['link', 'image'],
// //     ],
// //     imageResize: {
// //       displaySize: true,
// //     },
// //   };

// //   constructor(
// //     private postService: PostService,
// //     private messageService: MessageService,
// //     private confirmationService: ConfirmationService
// //   ) {}

// //   ngOnInit() {
// //     this.getPosts();
// //   }

// //   getPosts() {
// //     this.postService.getPosts().subscribe({
// //       next: (posts) => (this.posts = posts),
// //       error: (error) => console.error('Failed to load posts:', error),
// //     });
// //   }

// //   openDialogNew() {
// //     this.isEdit = false;
// //     this.isVisible = true;
// //     this.post = { title: [], tags: [], content: '' };
// //   }

// //   openDialogEdit(post: Post) {
// //     this.isEdit = true;
// //     this.isVisible = true;
// //     this.post = { ...post };
// //   }

// //   save() {
// //     if (this.isEdit && this.post.id) {
// //       this.postService.update(this.post.id, this.post).subscribe({
// //         next: () => {
// //           const index = this.posts.findIndex((p) => p.id === this.post.id);
// //           if (index !== -1) {
// //             this.posts[index] = { ...this.post };
// //             this.posts = [...this.posts];
// //           }
// //           this.isVisible = false;
// //           this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Post updated' });
// //         },
// //         error: (error) => console.error('Update failed:', error),
// //       });
// //     } else {
// //       this.postService.create(this.post).subscribe({
// //         next: (id) => {
// //           this.post.id = id;
// //           this.posts.unshift({
// //             ...this.post,
// //             id,
// //             createdDate: new Date().toJSON(),
// //           });
// //           this.posts = [...this.posts];
// //           this.isVisible = false;
// //           this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Post added' });
// //         },
// //         error: (error) => console.error('Create failed:', error),
// //       });
// //     }
// //   }

// //   delete(event: Event) {
// //     if (!this.post.id) return;

// //     this.confirmationService.confirm({
// //       target: event.target as EventTarget,
// //       message: 'Do you want to delete this post?',
// //       header: 'Delete Confirmation',
// //       icon: 'pi pi-info-circle',
// //       acceptButtonStyleClass: 'p-button-danger p-button-text',
// //       rejectButtonStyleClass: 'p-button-text p-button-text',
// //       acceptIcon: 'none',
// //       rejectIcon: 'none',
// //       accept: () => {
// //         this.postService.deletePost(this.post.id!).subscribe({
// //           next: () => {
// //             this.posts = this.posts.filter((p) => p.id !== this.post.id);
// //             this.isVisible = false;
// //             this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Post deleted' });
// //           },
// //           error: (error) => console.error('Delete failed:', error),
// //         });
// //       },
// //     });
// //   }
// // }
import { ActivatedRoute } from '@angular/router';

import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Post } from 'src/app/core/interface/post';
import { PostService } from 'src/app/core/service/post.service';


// const Embed = Quill.import('blots/embed');

// class FloatImageBlot extends Embed {
//   static blotName = 'floatImage';
//   static tagName = 'div';

//   static create(value: any) {
//     const container = document.createElement('div');
//     container.style.cssText = `
//       float: ${value.align || 'left'};
//       margin: 0 1em 1em 0;
//       display: inline-block;
//     `;

//     const img = document.createElement('img');
//     img.setAttribute('src', value.url);
//     img.style.width = value.width || '200px';

//     container.appendChild(img);
//     return container;
//   }

//   static value(node: any) {
//     const img = node.querySelector('img') || node;
//     return {
//       url: img.getAttribute('src'),
//       align: node.style.float || 'left'
//     };
//   }
// }

// Quill.register('formats/floatImage', FloatImageBlot);
// Quill.register('modules/imageResize', ImageResize);

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.scss'],
  providers: [MessageService, ConfirmationService],
})
export class FeedComponent implements OnInit {
  posts: Post[] = [];
  isVisible: boolean = false;
  isEdit: boolean = false;
  post: Post = {
    tags: [],
    title: []
  };
  tags: string = 'all';

  constructor(
    private postService: PostService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.tags = params.get('tags') || 'all';
      this.getPosts();
    });
  }

  // getPosts() {
  //   if (this.tags === 'all') {
  //     this.postService.getPosts().subscribe({
  //       next: (posts) => {
  //         this.posts = posts;
  //       },
  //       error: (error) => {
  //         console.log(error);
  //       }
  //     });
  //   } else {
  //     this.postService.getPostsByCategory(this.tags).subscribe({
  //       next: (posts) => {
  //         this.posts = posts;
  //       },
  //       error: (error) => {
  //         console.log(error);
  //       }
  //     });
  //   }
  // }

  // openDialogNew() {
  //   this.isEdit = false;
  //   this.isVisible = true;
  //   this.post = { title: [], tags: [], content: '' };
  // }

  // openDialogEdit(post: Post) {
  //   this.isEdit = true;
  //   this.isVisible = true;
  //   this.post = { ...post };
  // }


  getPosts() {
    this.postService.getPosts().subscribe({
      next: (posts) => {
        if (this.tags === 'all') {
          this.posts = posts;
        } else {
          this.posts = posts.filter(post => post.tags?.includes(this.tags));
        }
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
  

  // openDialogNew() {
  //   this.isEdit = false;
  //   this.isVisible = true;
  //   this.post = { tags: this.tags === 'all' ? [] : [this.tags] };
  // }
}
// export class FeedComponent implements OnInit {
//   posts: Post[] = [];
//   isVisible: boolean = false;
//   isEdit: boolean = false;
//   tags: string = 'all';
//   post: Post = {
//     tags: [],
//     title: []
//   };

//   editorConfig = {
//     toolbar: [
//       [{ 'header': [1, 2, false] }],
//       ['bold', 'italic', 'underline'],
//       [{ 'color': [] }, { 'background': [] }],
//       [{ 'align': [] }],
//       [{ 'list': 'ordered' }, { 'list': 'bullet' }],
//       ['link', 'image'],
//       ['clean']
//     ],
//     imageResize: {
//       displaySize: true,
//     },
//     clipboard: {
//       matchVisual: false
//     },
//     keyboard: {
//       bindings: {}
//     }
//   };

//   constructor(
//     private postService: PostService,
//     private messageService: MessageService,
//     private confirmationService: ConfirmationService
//   ) {}

//   ngOnInit() {
//     this.getPosts();
//   }

//   getPosts() {
//     this.postService.getPosts().subscribe({
//       next: (posts) => {
//         if (this.tags === 'all') {
//           this.posts = posts;
//         } else {
//           this.posts = posts.filter(post => post.tags?.includes(this.tags));
//         }
//       },
//       error: (error) => {
//         console.log(error);
//       }
//     });
//   }

//   // getPosts() {
//   //   this.postService.getPosts().subscribe({
//   //     next: (posts) => (this.posts = posts),
//   //     error: (error) => console.error('Failed to load posts:', error),
//   //   });
//   // }

//   openDialogNew() {
//     this.isEdit = false;
//     this.isVisible = true;
//     this.post = { title: [], tags: [], content: '' };
//   }

//   openDialogEdit(post: Post) {
//     this.isEdit = true;
//     this.isVisible = true;
//     this.post = { ...post };
//   }

//   save() {
//     if (this.isEdit && this.post.id) {
//       this.postService.update(this.post.id, this.post).subscribe({
//         next: () => {
//           const index = this.posts.findIndex((p) => p.id === this.post.id);
//           if (index !== -1) {
//             this.posts[index] = { ...this.post };
//             this.posts = [...this.posts];
//           }
//           this.isVisible = false;
//           this.messageService.add({ severity: 'success', summary: '성공', detail: '게시물이 업데이트되었습니다' });
//         },
//         error: (error) => console.error('업데이트 실패:', error),
//       });
//     } else {
//       this.postService.create(this.post).subscribe({
//         next: (id) => {
//           this.post.id = id;
//           this.posts.unshift({
//             ...this.post,
//             id,
//             createdDate: new Date().toJSON(),
//           });
//           this.posts = [...this.posts];
//           this.isVisible = false;
//           this.messageService.add({ severity: 'success', summary: '성공', detail: '게시물이 추가되었습니다' });
//         },
//         error: (error) => console.error('생성 실패:', error),
//       });
//     }
//   }

//   delete(event: Event) {
//     if (!this.post.id) return;

//     this.confirmationService.confirm({
//       target: event.target as EventTarget,
//       message: '이 게시물을 삭제하시겠습니까?',
//       header: '삭제 확인',
//       icon: 'pi pi-info-circle',
//       acceptButtonStyleClass: 'p-button-danger p-button-text',
//       rejectButtonStyleClass: 'p-button-text p-button-text',
//       acceptIcon: 'none',
//       rejectIcon: 'none',
//       accept: () => {
//         this.postService.deletePost(this.post.id!).subscribe({
//           next: () => {
//             this.posts = this.posts.filter((p) => p.id !== this.post.id);
//             this.isVisible = false;
//             this.messageService.add({ severity: 'info', summary: '확인됨', detail: '게시물이 삭제되었습니다' });
//           },
//           error: (error) => console.error('삭제 실패:', error),
//         });
//       },
//     });
//   }
// }

// import { Component, OnInit } from '@angular/core';
// import { ConfirmationService, MessageService } from 'primeng/api';
// import { Post } from 'src/app/core/interface/post';
// import { PostService } from 'src/app/core/service/post.service';
// import Quill from 'quill';
// import ImageResize from 'quill-image-resize';

// const ImageBlot = Quill.import('formats/image');

// class FloatImageBlot extends ImageBlot {
//   static blotName = 'image';

//   static create(value: string | { url: string, align?: string, width?: string }) {
//     const url = typeof value === 'string' ? value : value.url;
//     const node = super.create(url);

//     node.style.float = 'left';
//     node.style.margin = '0 1em 1em 0';

//     if (typeof value === 'object') {
//       if (value.align) node.style.float = value.align;
//       node.style.width = value.width || '200px';
//     } else {
//       node.style.width = '200px';
//     }

//     return node;
//   }

//   static value(node: any) {
//     return {
//       url: node.getAttribute('src'),
//       align: node.style.float || 'left',
//       width: node.style.width || '200px'
//     };
//   }

//   formats(node: any) {
//     const formats = super.formats(node);
//     formats.align = node.style.float;
//     formats.width = node.style.width;
//     return formats;
//   }
// }

// Quill.register(FloatImageBlot, true);
// Quill.register('modules/imageResize', ImageResize);

// @Component({
//   selector: 'app-feed',
//   templateUrl: './feed.component.html',
//   styleUrls: ['./feed.component.scss'],
//   providers: [MessageService, ConfirmationService],
// })
// export class FeedComponent implements OnInit {
//   posts: Post[] = [];
//   isVisible: boolean = false;
//   isEdit: boolean = false;
//   post: Post = {
//     tags: [],
//     title: []
//   };

//   editorConfig = {
//     toolbar: [
//       ['bold', 'italic', 'underline'],
//       [{ list: 'ordered' }, { list: 'bullet' }],
//       ['link', 'image'],
//     ],
//     imageResize: {
//       displaySize: true
//     }
//   };

//   constructor(
//     private postService: PostService,
//     private messageService: MessageService,
//     private confirmationService: ConfirmationService
//   ) {}

//   ngOnInit(): void {
//     this.loadPosts();
//   }

//   loadPosts(): void {
//     // this.postService.getPosts().subscribe(...)
//   }

//   openNewPost(): void {
//     this.post = { tags: [], title: [] };
//     this.isEdit = false;
//     this.isVisible = true;
//   }

//   editPost(post: Post): void {
//     this.post = { ...post };
//     this.isEdit = true;
//     this.isVisible = true;
//   }

//   savePost(): void {
//     if (this.isEdit) {
//       // this.postService.updatePost(this.post).subscribe(...)
//       this.messageService.add({severity:'success', summary: '성공', detail: '게시글이 수정되었습니다', life: 3000});
//     } else {
//       // this.postService.createPost(this.post).subscribe(...)
//       this.messageService.add({severity:'success', summary: '성공', detail: '게시글이 작성되었습니다', life: 3000});
//     }
//     this.isVisible = false;
//     this.loadPosts();
//   }

//   deletePost(post: Post): void {
//     this.confirmationService.confirm({
//       message: post.title[0]?.content + ' 게시글을 정말 삭제하시겠습니까?',
//       header: '삭제 확인',
//       icon: 'pi pi-info-circle',
//       accept: () => {
//         // this.postService.deletePost(post.id).subscribe(...)
//         this.messageService.add({severity:'success', summary: '성공', detail: '게시글이 삭제되었습니다'});
//         this.loadPosts();
//       }
//     });
//   }

//   hideDialog(): void {
//     this.isVisible = false;
//     this.isEdit = false;
//   }
// }





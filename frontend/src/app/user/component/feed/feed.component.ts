// import { Component } from '@angular/core';
// import { Post } from 'src/app/core/interface/post';
// import { PostService } from 'src/app/core/service/post.service';

// @Component({
//   selector: 'app-feed',
//   templateUrl: './feed.component.html',
//   styleUrls: ['./feed.component.scss']
// })
// export class FeedComponent {
//   posts: Post[] = [];
//   isVisible: boolean = false; // if the dialog is open
//   isEdit: boolean = false; // id the dialog is Edit or New
//   post: Post = {};

//   constructor(
//     private postService: PostService
//   ) { }

//   ngOnInit() {
//     this.getPosts();
//   }

//   getPosts() {
//     this.postService.getPosts().subscribe({
//       next: (posts) => {
//         this.posts = posts;
//       },
//       error: (error) => {
//         console.log(error);
//       }
//     })
//   }
  
// }
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Post } from 'src/app/core/interface/post';
import { PostService } from 'src/app/core/service/post.service';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.scss']
})
export class FeedComponent implements OnInit {
  posts: Post[] = [];
  isVisible: boolean = false;
  isEdit: boolean = false;
  post: Post = {};
  tags: string = 'all';

  constructor(
    private postService: PostService,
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
  

  openDialogNew() {
    this.isEdit = false;
    this.isVisible = true;
    this.post = { tags: this.tags === 'all' ? [] : [this.tags] };
  }
}
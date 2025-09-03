import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RealMocksService {
  private http: HttpClient = inject(HttpClient);
  constructor() { }

  /**
   * Adds a new post.
   * @param post The post to add.
   * @returns An observable of the added post.
   * Does not get cached until both includePostRequests and includeRequestsWithAuthHeaders are true.
   */
  addPost(post: any): Observable<any> {
    const headers = new HttpHeaders().append('Authorization', 'test-token');
    return this.http.post('https://jsonplaceholder.typicode.com/posts', post);
  }

  /**
   * Gets a post by ID.
   * @param id The ID of the post to retrieve.
   * @returns An observable of the post.
   * Does not get cached until includeRequestsWithAuthHeaders are true.
   * caching also be effected with filter
   */
  getPost(): Observable<any[]> {
    let headers = new HttpHeaders().append('Authorization', 'test-token');
    headers = headers.append('retain', 'true');
    return this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts/1', { headers });
  }

  /**
   * Gets all todos.
   * @returns An observable of the todos.
   * gets cached by default
   * Caching can also be affected with filter.
   */
  getTodos(): Observable<any[]> {
    return this.http.get<any[]>('https://jsonplaceholder.typicode.com/todos');
  }

  /**
   * Adds a new todo.
   * @returns An observable of the added todo.
   * cannot be cached until  includePostRequests is true.
   * Caching can also be affected with filter.
   */
  addTodo(): Observable<any> {
    const todo = {
      title: 'New Todo',
      completed: false,
      userId: 1
    };
    return this.http.post('https://dummyjson.com/todos/add', todo);
  }
}

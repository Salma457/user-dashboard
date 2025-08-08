import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { User, PaginatedUsersResponse } from '../models/user.model';

/**
 * Service for handling user-related API calls
 * Uses DummyJSON API for fetching user data
 */
@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly baseUrl = 'https://dummyjson.com';

  constructor(private http: HttpClient) {}

  /**
   * Fetch paginated list of users
   * @param page - Current page number (1-based)
   * @param pageSize - Number of items per page
   * @returns Observable of paginated users response
   */
  getUsers(page: number, pageSize: number): Observable<PaginatedUsersResponse> {
    const skip = (page - 1) * pageSize;
    const url = `${this.baseUrl}/users?limit=${pageSize}&skip=${skip}`;

    return this.http.get<any>(url).pipe(
      map((response) => ({
        users: response.users || [],
        total: response.total || 0,
        skip: response.skip || 0,
        limit: response.limit || pageSize,
      })),
      catchError(this.handleError)
    );
  }

  /**
   * Fetch user details by ID
   * @param userId - User ID to fetch
   * @returns Observable of user data
   */
  getUserById(userId: number): Observable<User> {
    const url = `${this.baseUrl}/users/${userId}`;

    return this.http.get<User>(url).pipe(catchError(this.handleError));
  }

  /**
   * Handle HTTP errors
   * @param error - HTTP error response
   * @returns Observable that throws the error
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred while fetching data';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Server Error: ${error.status} - ${error.message}`;

      if (error.status === 404) {
        errorMessage = 'User not found';
      } else if (error.status === 500) {
        errorMessage = 'Internal server error';
      }
    }

    console.error('UserService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  users: User[] = [];
  isLoading = true;
  isError = false;

  search = '';
  sortField: 'name' | 'company' = 'name';
  sortDirection: 'asc' | 'desc' = 'asc';

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.isLoading = false;
      },
      error: () => {
        this.isError = true;
        this.isLoading = false;
      }
    });
  }

  // Returns the filtered + sorted list of users
  get filteredUsers(): User[] {
    const query = this.search.toLowerCase();

    // Step 1: Filter by name or email
    const filtered = this.users.filter(user =>
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
    );

    // Step 2: Sort by selected field and direction
    return filtered.sort((a, b) => {
      const valueA = this.sortField === 'name' ? a.name : a.company.name;
      const valueB = this.sortField === 'name' ? b.name : b.company.name;
      if (this.sortDirection === 'asc') return valueA.localeCompare(valueB);
      return valueB.localeCompare(valueA);
    });
  }

  setSortField(field: 'name' | 'company') {
    this.sortField = field;
  }

  toggleDirection() {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
  }

  skeletonRows = [1, 2, 3, 4, 5, 6, 7, 8];
}

import { Component, OnInit } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';

const GET_ORDERS = gql`
  query {
    user(id: 1) {
      id
      name
      orders {
        id
        total
      }
    }
  }
`;

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  orders: any[] = [];

  constructor(private apollo: Apollo) {}

  ngOnInit() {
    this.apollo.watchQuery<any>({
      query: GET_ORDERS
    }).valueChanges.subscribe(({ data }) => {
      this.orders = data.user.orders;
    });
  }
}

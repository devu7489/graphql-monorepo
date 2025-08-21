import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
   constructor(private apollo: Apollo) {}
   getUsers(): Observable<any> {
      return this.apollo
        .watchQuery({
          query: gql`query { users { id name email } }`,
        })
        .valueChanges.pipe(map((result: any) => result.data.users));
    }
}

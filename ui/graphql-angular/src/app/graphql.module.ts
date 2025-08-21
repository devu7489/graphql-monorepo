import { inject, NgModule } from '@angular/core';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { ApolloClientOptions, InMemoryCache, from  } from '@apollo/client/core';
import { setContext } from '@apollo/client/link/context';
import { HttpClientModule } from '@angular/common/http';
import { onError } from '@apollo/client/link/error';
import { Router } from '@angular/router';

export function createApollo(): ApolloClientOptions<any> {
  const uri = 'http://localhost:4000/graphql';
  const httpLink = inject(HttpLink);
  const router = inject(Router);

  const auth = setContext(() => {
    const token = localStorage.getItem('jwt-token');
    return {
      headers: {
        Authorization: token ? `Bearer ${token}` : ''
      }
    };
  });

  const errorLink = onError(({ graphQLErrors, networkError }) => {
    if (graphQLErrors) {
      for (const err of graphQLErrors) {
        if (err.extensions?.['code'] === 'UNAUTHORIZED') {
          localStorage.removeItem('jwt-token');
          router.navigate(['/login']);
        }
      }
    }
    if (networkError) {
      console.error('Network error:', networkError);
    }
  });

  return {
    link: from([errorLink, auth, httpLink.create({ uri })]),
    cache: new InMemoryCache(),
  };
}


@NgModule({
  imports: [
    HttpClientModule
  ],
  providers: [provideApollo(createApollo)]
})
export class GraphQLModule {}


import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: 'http://127.0.0.1:8000/graphql', 
});

const authLink = setContext((_, { headers }) => {
  const orgSlug = localStorage.getItem('orgSlug') || 'acme-corp';

  return {
    headers: {
      ...headers,
      "X-Org-Slug": orgSlug,
    }
  }
});

export const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
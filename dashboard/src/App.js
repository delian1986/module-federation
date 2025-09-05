import React from 'react';
import { ApolloClient, InMemoryCache, ApolloProvider, useQuery, gql, createHttpLink } from '@apollo/client';

const UserCard = React.lazy(() => import('userCard/UserCard'));

const GET_USERS = gql`
  query GetUsers {
    users {
      id
      name
      email
      avatar
    }
  }
`;

const httpLink = createHttpLink({
  uri: 'http://localhost:4000',
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

const UserList = () => {
  const { loading, error, data } = useQuery(GET_USERS);

  if (loading) return <div style={{ textAlign: 'center', padding: '40px' }}>Loading...</div>;
  if (error) return <div style={{ textAlign: 'center', padding: '40px', color: 'red' }}>Error: {error.message}</div>;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '16px',
      padding: '20px'
    }}>
      {data.users.map(user => (
        <React.Suspense key={user.id} fallback={<div>Loading user card...</div>}>
          <UserCard user={user} />
        </React.Suspense>
      ))}
    </div>
  );
};

const App = () => {
  return (
    <ApolloProvider client={client}>
      <div>
        <header style={{
          backgroundColor: '#fff',
          padding: '20px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '20px'
        }}>
          <h1 style={{ margin: 0, color: '#333' }}>User Dashboard</h1>
        </header>
        <UserList />
      </div>
    </ApolloProvider>
  );
};

export default App;
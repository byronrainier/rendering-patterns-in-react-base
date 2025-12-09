function withLoading<T extends object>(Component: React.ComponentType<T>) {
  return (props: T & { isLoading: boolean }) => {
    const { isLoading, ...rest } = props;
    return isLoading ? <p>Loading...</p> : <Component {...(rest as T)} />;
  };
}

interface userProps {
  name: string;
}

const userComponent: React.FC<userProps> = ({ name }) => {
  return <p>Hola, {name}!!</p>;
};

const UserWithLoading = withLoading(userComponent);

export const ParentComponent = () => {
  return (
    <div>
      <UserWithLoading isLoading={true} name="Byron" />;
      <UserWithLoading isLoading={false} name="Raines" />;
    </div>
  );
};

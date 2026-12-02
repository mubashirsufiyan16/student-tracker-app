function withEmptyState(Component) {
  function WithEmptyState({ data, ...props }) {
    if (!data) {
      return <p>No tasks available. Add your first task!</p>;
    }

    return <Component data={data} {...props} />;
  }

  return WithEmptyState;
}

export default withEmptyState;

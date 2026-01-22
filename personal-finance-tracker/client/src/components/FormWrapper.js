const FormWrapper = ({ title, children, onSubmit }) => {
  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={onSubmit}>
        <h2 style={styles.title}>{title}</h2>
        {children}
      </form>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5", // smoky white
  },
  card: {
    background: "#fff",
    padding: "2rem",
    width: "320px",
    borderRadius: "8px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  title: {
    textAlign: "center",
    color: "rgb(224,83,31)", // your theme color
  },
};

export default FormWrapper;

import Navbar from "./componets/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <div className="content">
        <section id="home">
          <h1>Home Page</h1>
        </section>

        <section id="about">
          <h1>About Page</h1>
        </section>

        <section id="services">
          <h1>Services Page</h1>
        </section>

        <section id="contact">
          <h1>Contact Page</h1>
        </section>
      </div>
    </>
  );
}

export default App;